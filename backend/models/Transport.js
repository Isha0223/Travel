import { Schema, model } from 'mongoose';

const TransportSchema = new Schema({
  type: { type: String, enum: ['flight','train','bus','car'] },
  provider: String,
  origin: String,
  destination: String,
  departureTime: Date,
  arrivalTime: Date,
  seatsAvailable: Number,
  pricePerSeat: Number
}, { timestamps: true });

export default model('Transport', TransportSchema);
