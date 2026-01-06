import { Schema, model } from 'mongoose';

const TripSchema = new Schema({
  destination: {
    type: Schema.Types.ObjectId,
    ref: 'Destination',
    required: true
  },

  transports: [
    {
      transportId: {
        type: Schema.Types.ObjectId,
        ref: 'Transport'
      },
      seats: Number
    }
  ],

  hotels: [
    {
      hotelId: {
        type: Schema.Types.ObjectId,
        ref: 'Hotel'
      },
      roomType: String
    }
  ],

  startDate: Date,
  endDate: Date,

  price: Number,
  activities: [String]
}, { timestamps: true });

export default model('Trip', TripSchema);
