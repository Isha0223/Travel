import { Router } from 'express';
import Transport from '../models/Transport.js';
import Hotel from '../models/Hotel.js';

const router = Router();

router.post('/check-availability', async (req, res) => {
  try {
    const { origin, destination, departDate, returnDate, travelers, budget } = req.body;

    // dummy / MVP logic
    const outbound = await Transport.find({ origin, destination });
    const inbound = await Transport.find({ origin: destination, destination: origin });
    const hotels = await Hotel.find({ city: destination });

    const estimator = {
      transportMin: outbound[0]?.pricePerSeat || 0,
      hotelMin: hotels[0]?.rooms?.[0]?.pricePerNight || 0,
      travelers,
      nights: 3
    };

    res.json({
      estimator,
      outbound,
      inbound,
      hotels
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

export default router;
