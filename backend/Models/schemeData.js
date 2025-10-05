const mongoose = require("mongoose");

const schemeSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true 
  },
  description: { 
    type: String, 
    required: true 
  },
  eligibility: { 
    type: String 
  },
  lastDate: { 
    type: Date 
  } ,
  link: {  
    type: String,
    required: true, 
  },
}, { timestamps: true });

module.exports = mongoose.model("schemes", schemeSchema);
