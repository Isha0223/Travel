import express from 'express';
import Transport from '../models/Transport.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// get all transports
router.get('/', async (req, res) => {
  const transports = await Transport.find();
  res.json(transports);
});

// create transport (protected)
router.post('/', auth, async (req, res) => {
  const transport = new Transport(req.body);
  await transport.save();
  res.json(transport);
});

// update transport
router.put('/:id', auth, async (req, res) => {
  const transport = await Transport.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(transport);
});

// delete transport
router.delete('/:id', auth, async (req, res) => {
  await Transport.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Transport removed' });
});

export default router;
