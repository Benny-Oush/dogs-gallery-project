const User = require("../models/users.js");
const bcrypt = require("bcryptjs");

async function login(username, password) {
  const user = await User.findOne({ username });
  if (!user) {
    return false;
  }
  const correct = await bcrypt.compare(password, user.password);
  return { correct };
}

async function signup(username, password) {
  const user = new User({ username, password });
  await user.save();
  return { id: user._id, username };
}

async function changePassword(username, oldPassword, newPassword) {
  const user = await User.findOne({ username });
  if (!user) {
    return { correct: false };
  }
  const correct = await bcrypt.compare(oldPassword, user.password);
  if (correct) {
    user.password = newPassword;
    await user.save();
  }
  return { correct };
}

module.exports = {
  login,
  signup,
  changePassword,
};
