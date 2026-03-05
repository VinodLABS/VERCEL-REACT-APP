const express = require("express");
const router = express.Router();
const Quote = require("../models/Quote");

// GET all quotes
router.get("/", async (req, res) => {
  try {
    const quotes = await Quote.find().sort({ createdAt: -1 });
    res.json(quotes);
  } catch (error) {
    res.status(500).json({ error: "Server error", message: error.message });
  }
});

// GET single quote
router.get("/:id", async (req, res) => {
  try {
    const quote = await Quote.findById(req.params.id);
    if (!quote) {
      return res.status(404).json({ error: "Quote not found" });
    }
    res.json(quote);
  } catch (error) {
    res.status(500).json({ error: "Server error", message: error.message });
  }
});

// POST new quote
router.post("/", async (req, res) => {
  try {
    const { name, email, phone, postalCode, serviceType, message } = req.body;

    // Validation
    if (!name || !email || !phone) {
      return res.status(400).json({ error: "Name, email, and phone are required" });
    }

    const quote = new Quote({
      name,
      email,
      phone,
      postalCode,
      serviceType,
      message
    });

    await quote.save();
    res.status(201).json({ 
      message: "Quote request submitted successfully!",
      quote 
    });
  } catch (error) {
    res.status(500).json({ error: "Server error", message: error.message });
  }
});

// UPDATE quote status
router.patch("/:id", async (req, res) => {
  try {
    const { status } = req.body;
    const quote = await Quote.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    
    if (!quote) {
      return res.status(404).json({ error: "Quote not found" });
    }
    
    res.json(quote);
  } catch (error) {
    res.status(500).json({ error: "Server error", message: error.message });
  }
});

// DELETE quote
router.delete("/:id", async (req, res) => {
  try {
    const quote = await Quote.findByIdAndDelete(req.params.id);
    if (!quote) {
      return res.status(404).json({ error: "Quote not found" });
    }
    res.json({ message: "Quote deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Server error", message: error.message });
  }
});

module.exports = router;
