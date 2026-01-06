import Hotel from "../models/Hotel.js";

export const getHotels = async (req, res) => {
  try {
    const { city, maxPrice, minRating, type, sort } = req.query;

    let query = { isActive: true };

    if (city) query.city = new RegExp(city, "i");
    if (maxPrice) query.price = { $lte: Number(maxPrice) };
    if (minRating) query.rating = { $gte: Number(minRating) };
    if (type && type !== "All") query.type = type;

    let hotelsQuery = Hotel.find(query);

    // Sorting
    if (sort === "price") hotelsQuery = hotelsQuery.sort({ price: 1 });
    if (sort === "rating") hotelsQuery = hotelsQuery.sort({ rating: -1 });

    const hotels = await hotelsQuery;
    res.json(hotels);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
