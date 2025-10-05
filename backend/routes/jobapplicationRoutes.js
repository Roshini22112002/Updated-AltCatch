const express = require("express");
const router = express.Router();
const JobApplication = require("../Models/jobapplicationData");
const Job=require("../Models/jobData")
const twilio = require("twilio");

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = twilio(accountSid, authToken);

// Submit application
router.post("/", async (req, res) => {
  try {
    const{jobId,...rest}=req.body;
    const job=await Job.findById(jobId);
    if(!job)
      return res.status(404).json({error:"Job not found"})
    const app = await JobApplication.create({
      jobId,
      jobName:job.title,
      ...rest,
    })
    res.status(201).json(app);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: Get all applications
router.get("/", async (req, res) => {
  const apps = await JobApplication.find().populate("jobId");
  res.json(apps);
});
router.get("/:id", async (req, res) => {
  try {
    const app = await JobApplication.findById(req.params.id).populate("jobId");
    if (!app) return res.status(404).json({ error: "Application not found" });
    res.json(app);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Accept application
router.patch("/accept/:id", async (req, res) => {
    try{
  const app = await JobApplication.findByIdAndUpdate(
    req.params.id,
     { status: "Accepted" }, 
     { new: true }
    );
  if(!app){
    return res.status(404).json({error :"Application not found"})
  }
    await client.messages.create({
        body:`Hello ${app.name}, your job application for "${app.jobName}" has been accepted.`,
        from:process.env.TWILIO_PHONE_NUMBER,
        to:app.phone
    });
  res.json({message:"Application accepted and SMS sent",app});
}catch(err){
    console.error(err);
    res.status(500).json({error:err.message});
}
});
// Reject application
router.patch("/reject/:id", async (req, res) => {
    try {
      const app = await JobApplication.findByIdAndUpdate(
        req.params.id,
        { status: "Rejected" },
        { new: true }
      );
  
      if (!app) {
        return res.status(404).json({ error: "Application not found" });
      }
  
      await client.messages.create({
        body: `Hello ${app.name}, unfortunately your job application for "${app.jobName}" has been rejected.`,
        from: process.env.TWILIO_PHONE_NUMBER,
        to: app.phone
      });
  
      res.json({ message: "Application rejected and SMS sent", app });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: err.message });
    }
  });
  

// Delete application
router.delete("/:id", async (req, res) => {
  await JobApplication.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
