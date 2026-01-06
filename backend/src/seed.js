const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Destination = require('../models/Destination');
const Hotel = require('../models/Hotel');
const Transport = require('../models/Transport');

const run = async () => {
  await connectDB();
  await Destination.deleteMany({});
  await Hotel.deleteMany({});
  await Transport.deleteMany({});

  const dest = await Destination.create({
    name: 'Goa', country: 'India', description: 'Beaches, nightlife, seaside', images: [], lat:15.2993, lng:74.1240, tags:['beach','party']
  });

  const hotel = await Hotel.create({
    destinationId: dest._id,
    name: 'Goa Beach Resort',
    address: 'Calangute',
    rating: 4.2,
    rooms: [{ roomType: 'Deluxe', pricePerNight: 3000, totalRooms: 10 }, { roomType:'Standard', pricePerNight:2000, totalRooms: 15 }],
    images: []
  });

  const t1 = await Transport.create({
    type: 'flight', provider: 'AirGoa', origin: 'Mumbai', destination: 'Goa',
    departureTime: new Date(Date.now() + 24*60*60*1000), arrivalTime: new Date(Date.now() + 24*60*60*1000 + 2*60*60*1000),
    seatsAvailable: 120, pricePerSeat: 3500
  });

  const t2 = await Transport.create({
    type: 'flight', provider: 'AirGoa', origin: 'Goa', destination: 'Mumbai',
    departureTime: new Date(Date.now() + 4*24*60*60*1000), arrivalTime: new Date(Date.now() + 4*24*60*60*1000 + 2*60*60*1000),
    seatsAvailable: 120, pricePerSeat: 3500
  });

  console.log('Seed done');
  process.exit();
};

run();
