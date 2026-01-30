const mongoose = require("mongoose");

const LocationSchema = new mongoose.Schema({
  userId: { type: String, default: null },
  name: { type: String, required: true },
  lat: { type: Number, required: true },
  lng: { type: Number, required: true },
  address: { type: String, default: null },


  userAgent: { type: String, default: "Unknown" },


  headerUserAgent: { type: String, default: "Unknown" },


  reportedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Location", LocationSchema);
