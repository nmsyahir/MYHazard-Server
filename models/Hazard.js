const mongoose = require("mongoose");

const HazardSchema = new mongoose.Schema({
  title: { type: String, required: true },
  type: { type: String, required: true },
  severity: { type: Number, default: 1, min: 1, max: 5 },
  lat: { type: Number, required: true },
  lng: { type: Number, required: true },
  description: { type: String, default: "" },
  reportedBy: { type: String, default: "system" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Hazard", HazardSchema);
