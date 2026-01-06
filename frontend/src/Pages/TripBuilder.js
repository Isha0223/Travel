import React, { useState } from 'react';
import API from '../Services/api';
import dayjs from 'dayjs';
import './TripBuilder.css';

export default function TripBuilder(){
  const [form, setForm] = useState({
    origin: '', destination: '', departDate: dayjs().format('YYYY-MM-DD'),
    returnDate: dayjs().add(3,'day').format('YYYY-MM-DD'), travelers:1, budget: ''
  });
  const [result, setResult] = useState(null);
  const [selection, setSelection] = useState({ outbound:null, inbound:null, hotel:null });

  const search = async (e) => {
    e?.preventDefault();
    try {
      const res = await API.post('/trips/check-availability', {
        origin: form.origin, destination: form.destination,
        departDate: form.departDate, returnDate: form.returnDate, travelers: form.travelers, budget: form.budget
      });
      setResult(res.data);
    } catch (err) {
      alert('Error searching');
    }
  };

  const addToCart = async () => {
    // Build booking payload
    const payload = {
      tripDetails: { origin: form.origin, destination: form.destination, departDate: form.departDate, returnDate: form.returnDate, travelers: form.travelers },
      transportBookings: [],
      hotelBookings: [],
      totalPrice: 0
    };
    if (selection.outbound) payload.transportBookings.push({ transportId: selection.outbound._id, seats: form.travelers, price: selection.outbound.pricePerSeat });
    if (selection.inbound) payload.transportBookings.push({ transportId: selection.inbound._id, seats: form.travelers, price: selection.inbound.pricePerSeat });
    if (selection.hotel) {
      const nights = Math.ceil((new Date(form.returnDate) - new Date(form.departDate))/(1000*60*60*24)) || 1;
      payload.hotelBookings.push({ hotelId: selection.hotel._id, roomType: selection.hotel.rooms?.[0]?.roomType || 'Standard', nights, pricePerNight: selection.hotel.rooms?.[0]?.pricePerNight || 0 });
      payload.totalPrice = (selection.outbound?.pricePerSeat||0 + selection.inbound?.pricePerSeat||0) * form.travelers + (selection.hotel.rooms?.[0]?.pricePerNight||0) * nights;
    }
    // save booking (will decrement naive inventory)
    try {
      await API.post('/bookings', payload);
      alert('Booking created (status pending). Payment integration TODO.');
    } catch (err) {
      alert(err.response?.data?.msg || 'Booking failed');
    }
  };

  return (
    <div>
      <h1>Trip Builder</h1>
      <form onSubmit={search} className="form-grid">
        <input placeholder="Origin" value={form.origin} onChange={e=>setForm({...form, origin: e.target.value})} />
        <input placeholder="Destination" value={form.destination} onChange={e=>setForm({...form, destination: e.target.value})} />
        <input type="date" value={form.departDate} onChange={e=>setForm({...form, departDate:e.target.value})}/>
        <input type="date" value={form.returnDate} onChange={e=>setForm({...form, returnDate:e.target.value})}/>
        <input type="number" value={form.travelers} min={1} onChange={e=>setForm({...form, travelers: Number(e.target.value)})}/>
        <input placeholder="Your budget (optional)" value={form.budget} onChange={e=>setForm({...form, budget: e.target.value})}/>
        <button type="submit">Search</button>
      </form>

      {result && (
        <div className="result">
          <h3>Estimator</h3>
          <pre>{JSON.stringify(result.estimator, null, 2)}</pre>

          <div>
            <h3>Outbound options</h3>
            {result.outbound.map(o => (
              <div key={o._id} className="card-small">
                <div>{o.provider} — {o.type} — ₹{o.pricePerSeat}</div>
                <div>{new Date(o.departureTime).toLocaleString()}</div>
                <button onClick={()=>setSelection({...selection, outbound: o})}>Select</button>
              </div>
            ))}
          </div>

          <div>
            <h3>Return options</h3>
            {result.inbound.map(o => (
              <div key={o._id} className="card-small">
                <div>{o.provider} — ₹{o.pricePerSeat}</div>
                <div>{new Date(o.departureTime).toLocaleString()}</div>
                <button onClick={()=>setSelection({...selection, inbound: o})}>Select</button>
              </div>
            ))}
          </div>

          <div>
            <h3>Hotels</h3>
            {result.hotels.map(h => (
              <div key={h._id} className="card-small">
                <div>{h.name} — rating {h.rating}</div>
                <div>Room: {h.rooms?.[0]?.roomType} — ₹{h.rooms?.[0]?.pricePerNight}/night</div>
                <button onClick={()=>setSelection({...selection, hotel: h})}>Select</button>
              </div>
            ))}
          </div>

          <div className="selection-summary">
            <h3>Selection</h3>
            <pre>{JSON.stringify(selection, null, 2)}</pre>
            <button onClick={addToCart}>Confirm & Book</button>
          </div>
        </div>
      )}
    </div>
  );
}
