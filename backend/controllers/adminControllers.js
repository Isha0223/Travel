export const getAllBookings = async (req, res) => {
  const bookings = await Booking.find()
    .populate("user")
    .populate("hotel");

  res.json(bookings);
};

export const updateBookingStatus = async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  booking.status = req.body.status;

  booking.statusTimeline.push({
    status: req.body.status
  });

  await booking.save();
  res.json(booking);
};
