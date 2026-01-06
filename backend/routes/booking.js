import express from 'express';
import Booking from '../models/Booking.js';
import Transport from '../models/Transport.js';
import Hotel from '../models/Hotel.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// create booking
router.post('/', auth, async (req, res) => {
  try {
    const payload = req.body;

    // Transport seats
    for (const tb of payload.transportBookings || []) {
      const t = await Transport.findById(tb.transportId);
      if (!t)
        return res.status(400).json({ msg: 'Transport not found' });

      if (t.seatsAvailable < tb.seats)
        return res.status(400).json({ msg: 'Not enough seats' });

      t.seatsAvailable -= tb.seats;
      await t.save();
    }

    // Hotel rooms
    for (const hb of payload.hotelBookings || []) {
      const hotel = await Hotel.findById(hb.hotelId);
      if (!hotel)
        return res.status(400).json({ msg: 'Hotel not found' });

      const room = hotel.rooms.find(
        r => r.roomType === hb.roomType
      );

      if (!room || room.totalRooms < 1)
        return res.status(400).json({ msg: 'No rooms available' });

      room.totalRooms = Math.max(0, room.totalRooms - 1);
      await hotel.save();
    }

    const booking = new Booking({
      userId: req.user._id,
      tripDetails: payload.tripDetails,
      transportBookings: payload.transportBookings,
      hotelBookings: payload.hotelBookings,
      activities: payload.activities || [],
      totalPrice: payload.totalPrice
    });

    await booking.save();
    res.json({ booking });

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// user bookings
router.get('/user', auth, async (req, res) => {
  const bookings = await Booking.find({ userId: req.user._id })
    .populate('transportBookings.transportId')
    .populate('hotelBookings.hotelId');

  res.json(bookings);
});

export default router;
