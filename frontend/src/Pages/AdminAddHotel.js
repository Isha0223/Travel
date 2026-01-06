import { useState } from "react";

export default function AdminAddHotel() {
  const [images, setImages] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", e.target.name.value);
    formData.append("city", e.target.city.value);
    formData.append("price", e.target.price.value);
    formData.append("rating", e.target.rating.value);
    formData.append("type", e.target.type.value);

    for (let img of images) {
      formData.append("images", img);
    }

    await fetch("http://localhost:5000/api/admin/hotels/add-hotel", {
      method: "POST",
      body: formData
    });

    alert("✅ Hotel Added Successfully");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Hotel Name" required />
      <input name="city" placeholder="City" required />
      <input name="price" placeholder="Price" />
      <input name="rating" placeholder="Rating" />
      <input name="type" placeholder="Hotel/Home/Resort" />

      <input
        type="file"
        multiple
        accept="image/*"
        onChange={(e) => setImages(e.target.files)}
      />

      <button>Add Hotel</button>
    </form>
  );
}
