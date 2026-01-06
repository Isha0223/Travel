import React, { useEffect, useState } from "react";
import API from "../Services/api";
import "./MyBookings.css";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loadingId, setLoadingId] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await API.get("/bookings/my");
      setBookings(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const cancelBooking = async (bookingId) => {
    if (!window.confirm("Are you sure you want to cancel this booking?"))
      return;

    try {
      setLoadingId(bookingId);
      await API.put(`/bookings/${bookingId}/cancel`);
      await fetchBookings(); // refresh list
    } catch (err) {
      alert(err.response?.data?.message || "Cancel failed");
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="my-bookings">
      <h2>My Bookings</h2>

      {bookings.length === 0 && <p>No bookings found</p>}

      {bookings.map((b) => (
        <div key={b._id} className="card">
          <h4>
            {b.tripDetails?.origin} → {b.tripDetails?.destination}
          </h4>

          <p>
            {new Date(b.checkIn).toDateString()} –{" "}
            {new Date(b.checkOut).toDateString()}
          </p>

          <p>Total: ₹{b.totalPrice}</p>

          <p>
            Status:{" "}
            <span className={`status ${b.status}`}>
              {b.status.toUpperCase()}
            </span>
          </p>

          {b.status === "refunded" && (
            <p className="refund">
              Refund Amount: ₹{b.refundAmount}
            </p>
          )}

          {b.status === "booked" && (
            <button
              className="cancel-btn"
              onClick={() => cancelBooking(b._id)}
              disabled={loadingId === b._id}
            >
              {loadingId === b._id ? "Cancelling..." : "Cancel Booking"}
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
