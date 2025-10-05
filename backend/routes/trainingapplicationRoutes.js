const express = require("express");
const router = express.Router();
const TrainingApplication = require("../Models/trainingapplicationData");
const twilio=require("twilio")

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = twilio(accountSid, authToken);

// Submit application (optional payment)
router.post("/", async (req, res) => {
  try {
    const app = await TrainingApplication.create(req.body);
    res.status(201).json(app);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: Get all applications
router.get("/", async (req, res) => {
  const apps = await TrainingApplication.find().populate("trainingId","title");
  const mapped = apps.map(app => ({
    ...app.toObject(),
    trainingName: app.trainingName || app.trainingId?.title
  }));
  res.json(mapped);
});

// Accept application
router.patch("/accept/:id", async (req, res) => {
  try {
    const app = await TrainingApplication.findByIdAndUpdate(
      req.params.id,
      { status: "Accepted" },
      { new: true }
    );
    if (!app) {
        return res.status(404).json({ error: "Application not found" });
    }
    await client.messages.create({
        body:`Hello ${app.name},your training application for "${app.trainingName}",has been accecpted.Payment status:${app.paymentStatus}`,
        from:process.env.TWILIO_PHONE_NUMBER,
        to:app.phone,
    })
    res.json({ message: "Application accepted", app });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// Reject application (Admin) & send SMS
router.patch("/reject/:id", async (req, res) => {
    try {
      const app = await TrainingApplication.findByIdAndUpdate(
        req.params.id,
        { status: "Rejected" },
        { new: true }
      );
  
      if (!app) return res.status(404).json({ error: "Application not found" });
  
      // Send SMS via Twilio
      await client.messages.create({
        body: `Hello ${app.name}, your training application for "${app.trainingName}" has been rejected.`,
        from: process.env.TWILIO_PHONE_NUMBER,
        to: app.phone,
      });
  
      res.json({ message: "Application rejected and SMS sent", app });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: err.message });
    }
  });
  

// Delete application
router.delete("/:id", async (req, res) => {
  await TrainingApplication.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
