const mongoose = require("mongoose");

const clientSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String },
    phone: { type: String, required: true },
    service: { type: String, required: true },
    eventDate: { type: String, required: true },
    status: {
      type: String,
      enum: ["New", "Contacted", "Booked", "Completed","Rejected"],
      default: "New",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Client", clientSchema);
