const express = require("express");
const router = express.Router();
const Service = require("../models/Service");

// GET all services
router.get("/", async (req, res) => {
  try {
    const services = await Service.find({ isActive: true }).sort({ order: 1 });
    res.json(services);
  } catch (error) {
    res.status(500).json({ error: "Server error", message: error.message });
  }
});

// GET single service
router.get("/:id", async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ error: "Service not found" });
    }
    res.json(service);
  } catch (error) {
    res.status(500).json({ error: "Server error", message: error.message });
  }
});

// POST new service
router.post("/", async (req, res) => {
  try {
    const { name, description, image, order } = req.body;

    if (!name) {
      return res.status(400).json({ error: "Service name is required" });
    }

    const service = new Service({
      name,
      description,
      image,
      order
    });

    await service.save();
    res.status(201).json({
      message: "Service created successfully",
      service
    });
  } catch (error) {
    res.status(500).json({ error: "Server error", message: error.message });
  }
});

// UPDATE service
router.put("/:id", async (req, res) => {
  try {
    const { name, description, image, isActive, order } = req.body;
    
    const service = await Service.findByIdAndUpdate(
      req.params.id,
      { name, description, image, isActive, order },
      { new: true, runValidators: true }
    );

    if (!service) {
      return res.status(404).json({ error: "Service not found" });
    }

    res.json({
      message: "Service updated successfully",
      service
    });
  } catch (error) {
    res.status(500).json({ error: "Server error", message: error.message });
  }
});

// DELETE service
router.delete("/:id", async (req, res) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) {
      return res.status(404).json({ error: "Service not found" });
    }
    res.json({ message: "Service deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Server error", message: error.message });
  }
});

module.exports = router;
