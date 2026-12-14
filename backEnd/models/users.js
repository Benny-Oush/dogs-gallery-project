const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const schema = new mongoose.Schema({
  username: {
    type: String,
    minlength: 3,
    unique: true,
    required: [true, "username required"],
  },
  password: {
    type: String,
    required: [true, "password required"],
  },
  profile_picture: {
    type: String,
  },
});

schema.pre('save', async function(){
  if (!this.isModified('password')){
    return;
  }
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
});

const model = mongoose.model("users", schema);

module.exports = model;
