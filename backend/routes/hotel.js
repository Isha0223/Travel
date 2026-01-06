import express from 'express';
import Hotel from '../models/Hotel.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// get all hotels
router.get('/', async (req, res) => {
  const hotels = await Hotel.find();
  res.json(hotels);
});

// create hotel (protected)
router.post('/', auth, async (req, res) => {
  const hotel = new Hotel(req.body);
  await hotel.save();
  res.json(hotel);
});

// update hotel
router.put('/:id', auth, async (req, res) => {
  const hotel = await Hotel.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(hotel);
});

// delete hotel
router.delete('/:id', auth, async (req, res) => {
  await Hotel.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Hotel removed' });
});

export default router;
