export default function BookButton() {
  const book = async () => {
    const res = await fetch("http://localhost:5000/api/book", {
      method: "POST"
    });
    const data = await res.json();
    alert(data.message);
  };

  return <button onClick={book}>Book Now</button>;
}
