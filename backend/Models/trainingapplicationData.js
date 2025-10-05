const mongoose = require("mongoose");

const trainingApplicationSchema = new mongoose.Schema({
  trainingId: { type: mongoose.Schema.Types.ObjectId, ref: "trainings" },
  trainingName: String,
  name: String,
  email: String,
  phone: String,
  status: { type: String, default: "Pending" }, // Accepted/Rejected
  paymentStatus: { type: String, default: "Pending" }, // Pending/Paid
  amount: { type: Number, default: 100 } // default fee
}, { timestamps: true });

module.exports = mongoose.model("trainingApplications", trainingApplicationSchema);
