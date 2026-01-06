const token = localStorage.getItem("token");

const res = await fetch("http://localhost:5000/api/admin/bookings", {
  headers: {
    Authorization: `Bearer ${token}`
  }
});
