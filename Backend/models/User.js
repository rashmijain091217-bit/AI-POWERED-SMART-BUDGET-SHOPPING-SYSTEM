const mongoose = require('mongoose');

 const UserSchema=new mongoose.Schema({
 
   name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    isAdmin: { type: Boolean, default: false },

  phoneNumber: {
    type:String,
  },
  
  createdAt:{
    type:Date,
    default:Date.now
  },
  addresses:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Address",
}],

});

module.exports =mongoose.model("User" , UserSchema);