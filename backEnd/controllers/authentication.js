const bcrypt = require('bcryptjs');
const User = require('../models/users.js');

async function login(username, password) {
  const user = await User.findOne({username});
  if (!user) {
    return null;
  }
  const correct = await bcrypt.compare(password, user.password);
  if (!correct) {
    return null;
  }
  return {
    id: user._id,
    username: user.username,
    profile_picture: user.profile_picture || null,
  };
}

async function signup(username, password) {
  const user = new User({username, password});
  await user.save();
  return {
    id: user._id,
    username: user.username,
    profile_picture: user.profile_picture || null,
  };
}

async function changePassword(username, old_password, new_password){
     const user = await User.findOne({username});
    if (!user){
        return false;
    }
    const correct = await bcrypt.compare(old_password, user.password);
    if (correct){
        user.password = new_password;
        await user.save();
    }
    return correct;
}

module.exports = {login, signup, changePassword};