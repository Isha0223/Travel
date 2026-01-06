import Booking from "../models/Booking.js";
import Transport from "../models/Transport.js";
import Hotel from "../models/Hotel.js";

/**
 * CREATE BOOKING
 */
export const createBooking = async (req, res) => {
  try {
    const payload = req.body;

    // -------- TRANSPORT AVAILABILITY --------
    for (const tb of payload.transportBookings || []) {
      const transport = await Transport.findById(tb.transportId);
      if (!transport)
        return res.status(400).json({ message: "Transport not found" });

      if (transport.seatsAvailable < tb.seats)
        return res.status(400).json({ message: "Not enough seats available" });

      transport.seatsAvailable -= tb.seats;
      await transport.save();
    }

    // -------- HOTEL AVAILABILITY --------
    for (const hb of payload.hotelBookings || []) {
      const hotel = await Hotel.findById(hb.hotelId);
      if (!hotel)
        return res.status(400).json({ message: "Hotel not found" });

      const room = hotel.rooms.find(r => r.roomType === hb.roomType);
      if (!room || room.availableRooms < 1)
        return res.status(400).json({ message: "No rooms available" });

      room.availableRooms -= 1;
      await hotel.save();
    }

    const booking = await Booking.create({
      user: req.user._id,
      hotel: payload.hotelId,
      checkIn: payload.checkIn,
      checkOut: payload.checkOut,
      guests: payload.guests,
      totalPrice: payload.totalPrice,
      statusTimeline: [{ status: "booked" }]
    });

    res.status(201).json(booking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * GET LOGGED-IN USER BOOKINGS
 */
export const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate("hotel");

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * CANCEL BOOKING + REFUND + RESTORE AVAILABILITY
 */
export const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking)
      return res.status(404).json({ message: "Booking not found" });

    if (booking.user.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Not authorized" });

    if (booking.status !== "booked")
      return res.status(400).json({ message: "Booking already cancelled" });

    // -------- REFUND CALCULATION --------
    const now = new Date();
    const diffHours =
      (new Date(booking.checkIn) - now) / (1000 * 60 * 60);

    let refundAmount = 0;

    if (diffHours >= 48) refundAmount = booking.totalPrice;
    else if (diffHours >= 24) refundAmount = booking.totalPrice * 0.5;

    booking.status = refundAmount > 0 ? "refunded" : "cancelled";
    booking.refundAmount = refundAmount;

    booking.statusTimeline.push({
      status: booking.status
    });

    // -------- RESTORE HOTEL AVAILABILITY --------
    const hotel = await Hotel.findById(booking.hotel);
    if (hotel) {
      hotel.availableRooms += 1;
      await hotel.save();
    }

    await booking.save();

    res.json({
      message: "Booking cancelled successfully",
      refundAmount
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
