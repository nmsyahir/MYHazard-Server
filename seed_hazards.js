require("dotenv").config();
const mongoose = require("mongoose");
const Hazard = require("./models/Hazard");

async function run() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected");

    await Hazard.deleteMany({});
    console.log("🧹 Hazards cleared");

    const sample = [
      // ===================== PERLIS / NORTH (for your demo) =====================
      {
        title: "Flooded Road (Arau)",
        type: "flood",
        severity: 4,
        lat: 6.4319,
        lng: 100.2695,
        description: "Water covering one lane near residential area",
        reportedBy: "system"
      },
      {
        title: "Pothole (Kangar)",
        type: "pothole",
        severity: 3,
        lat: 6.4430,
        lng: 100.1980,
        description: "Large pothole near main road, slow down",
        reportedBy: "system"
      },
      {
        title: "Roadblock (Kuala Perlis)",
        type: "roadblock",
        severity: 2,
        lat: 6.4015,
        lng: 100.1317,
        description: "Maintenance work, one lane closed",
        reportedBy: "system"
      },
      {
        title: "Accident (Changlun)",
        type: "accident",
        severity: 5,
        lat: 6.4376,
        lng: 100.4328,
        description: "Minor accident, expect heavy traffic",
        reportedBy: "system"
      },
      {
        title: "Flood Alert (Jitra)",
        type: "flood",
        severity: 3,
        lat: 6.2687,
        lng: 100.4203,
        description: "Rising water level reported by users",
        reportedBy: "system"
      },

      // ===================== KUALA LUMPUR (nationwide sample) =====================
      {
        title: "Pothole (KL)",
        type: "pothole",
        severity: 3,
        lat: 3.1390,
        lng: 101.6869,
        description: "Large pothole near junction",
        reportedBy: "system"
      },
      {
        title: "Accident (KL)",
        type: "accident",
        severity: 5,
        lat: 3.1579,
        lng: 101.7112,
        description: "Minor accident, expect delay",
        reportedBy: "system"
      },
      {
        title: "Roadblock (Shah Alam)",
        type: "roadblock",
        severity: 2,
        lat: 3.0823,
        lng: 101.5850,
        description: "Maintenance work",
        reportedBy: "system"
      }
    ];

    await Hazard.insertMany(sample);
    console.log("✅ Hazards seeded:", sample.length);
    process.exit(0);
  } catch (err) {
    console.error("❌ Seed failed:", err.message);
    process.exit(1);
  }
}

run();
