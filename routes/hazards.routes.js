const express = require("express");
const router = express.Router();
const Hazard = require("../models/Hazard");

// ✅ helper: haversine distance (km)
function distanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371.0;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) *
    Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) *
    Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// GET /api/hazards
// supports:
// - ?type=...
// - ?limit=...
// - ✅ ?lat=...&lng=...&radiusKm=...
router.get("/hazards", async (req, res) => {
  try {
    const { limit = 200, type, lat, lng, radiusKm } = req.query;

    const filter = {};
    if (type) filter.type = type;

    const lim = Math.min(parseInt(limit, 10) || 200, 500);

    let data = await Hazard.find(filter)
      .sort({ createdAt: -1 })
      .limit(lim);

    const hasGeo =
      lat !== undefined && lng !== undefined && radiusKm !== undefined &&
      lat !== "" && lng !== "" && radiusKm !== "";

    if (hasGeo) {
      const uLat = parseFloat(lat);
      const uLng = parseFloat(lng);
      const rKm = parseFloat(radiusKm);

      if (Number.isNaN(uLat) || Number.isNaN(uLng) || Number.isNaN(rKm) || rKm <= 0) {
        return res.status(400).json({ success: false, error: "Invalid lat/lng/radiusKm" });
      }

      data = data.filter(h => distanceKm(uLat, uLng, h.lat, h.lng) <= rKm);
    }

    res.json(data);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/hazards (crowdsource)
router.post("/hazards", async (req, res) => {
  try {
    const { title, type, severity, lat, lng, description, reportedBy } = req.body;

    if (!title || !type || lat === undefined || lng === undefined) {
      return res.status(400).json({
        success: false,
        error: "Missing required fields: title, type, lat, lng"
      });
    }

    const hazard = await Hazard.create({
      title,
      type,
      severity: severity ?? 1,
      lat,
      lng,
      description: description ?? "",
      reportedBy: reportedBy ?? "anonymous"
    });

    res.json({ success: true, message: "Hazard saved", hazard });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.delete("/hazards", async (req, res) => {
  try {
    const result = await Hazard.deleteMany({});
    res.json({ success: true, deleted: result.deletedCount });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
