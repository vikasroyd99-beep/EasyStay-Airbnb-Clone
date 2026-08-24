const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
  res.json([
    {
      id: 1,
      title: "Luxury Villa",
      location: "Hyderabad",
      price: 2500,
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800"
    },
    {
      id: 2,
      title: "Beach House",
      location: "Goa",
      price: 5000,
      image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800"
    },
    {
      id: 3,
      title: "Mountain View",
      location: "Manali",
      price: 3200,
      image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800"
    },
    {
      id: 4,
      title: "Lake View Cottage",
      location: "Ooty",
      price: 2800,
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800"
    },
    {
      id: 5,
      title: "City Apartment",
      location: "Bengaluru",
      price: 2200,
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800"
    },
    {
      id: 6,
      title: "Royal Palace",
      location: "Jaipur",
      price: 6000,
      image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800"
    },
    {
      id: 7,
      title: "Forest Cabin",
      location: "Coorg",
      price: 3500,
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800"
    },
    {
      id: 8,
      title: "Sea View Resort",
      location: "Vizag",
      price: 4200,
      image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800"
    }
  ]);
});

module.exports = router;