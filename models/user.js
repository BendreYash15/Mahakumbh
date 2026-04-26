// const { name } = require('ejs')
const mongoose = require('mongoose');

mongoose.connect("mongodb://127.0.0.1:27017/backend")
  .then(() => {
    console.log("Database connected...");
  })
  .catch((err) => {
    console.log("Connection error:", err);
  });
 const userSchema=mongoose.Schema({
   username:String,
   email:String,
   password:String,
   age:Number,
   City:String
 })

 module.exports=mongoose.model('user',userSchema);