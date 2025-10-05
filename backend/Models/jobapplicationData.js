const mongoose = require("mongoose");

const fishermanApplicationSchema = new mongoose.Schema({
  jobId: { type: mongoose.Schema.Types.ObjectId, ref: "jobs" }, // lowercase
  jobName: String,
  name: String,
  age: Number,
  gender: String,
  address: String,
  phone: String,
  idNumber: String, // fisherman ID number
  bankAccount: String,
  status: { type: String, default: "Pending" }
}, { timestamps: true });

module.exports = mongoose.model("jobapplications", fishermanApplicationSchema);
