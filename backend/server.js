const express=require('express')
const cors = require('cors');
const server=express()
require('dotenv').config()
const connectDB = require('./connection')
connectDB()
const port=process.env.PORT || 4000;

server.use(cors());
server.use(express.json());

const authRoutes = require("./routes/authRoutes");
server.use("/api/auth", authRoutes);
const jobRoutes=require("./routes/jobRoutes")
server.use("/api",jobRoutes)
const traininRoutes=require("./routes/trainingRoutes")
server.use("/api",traininRoutes)
const schemeRoutes=require("./routes/schemeRoutes")
server.use("/api",schemeRoutes)
const jobapplicationRoutes=require("./routes/jobapplicationRoutes")
server.use("/api/jobApplications",jobapplicationRoutes)
const trainiapplicationRoutes=require("./routes/trainingapplicationRoutes")
server.use("/api/trainingApplications",trainiapplicationRoutes)

server.listen(port,()=>{
    console.log(`The server is listening at port ${port}`)
})