const express = require("express");
const Review = require("../models/Review");

const router = express.Router();

// Get all reviews
router.get("/", async (req, res) => {
  try {
    const reviews = await Review.find();
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: "Error fetching reviews" });
  }
});

// Add a review
router.post("/add", async (req, res) => {
  try {
    const newReview = new Review(req.body);

    await newReview.save();

    res.json({
      message: "Review Added Successfully",
      review: newReview
    });
  } catch (error) {
    res.status(500).json({
      message: "Error adding review"
    });
  }
});

module.exports = router;