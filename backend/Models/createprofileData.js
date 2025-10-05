const mongoose=require('mongoose')
const profileSchema=new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name:{type:String,required:true},
    email:{type:String,required:true},
    phone:{type:Number,required:true},
    location:{type:String,required:true},
    skills:{type:String,required:true},
    workHistory:[
    {company:String,
    role:String,
    duration:Number}],
    image:String

})
module.exports=mongoose.model('profiledetails',profileSchema)