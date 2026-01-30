const express = require("express");
const router = express.Router();
const Location = require("../models/Location");

router.post("/location", async (req, res) => {
  try {
    const { userId, name, lat, lng, address, userAgent } = req.body;


    const headerUA = req.headers["user-agent"] || "Unknown";
    const finalUA =
      (typeof userAgent === "string" && userAgent.trim().length > 0)
        ? userAgent.trim()
        : headerUA;

    const doc = await Location.create({
      userId: userId || null,
      name,
      lat,
      lng,
      address: address || null,
      userAgent: finalUA,
      headerUserAgent: headerUA,
      reportedAt: new Date()
    });

    res.json({ success: true, message: "Location saved to database", id: doc._id });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
