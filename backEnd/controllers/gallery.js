const User = require("../models/users.js");
const Favorite = require("../models/favorites.js");

async function changeProfilePicture(username, profile_picture) {
  const user = await User.findOneAndUpdate(
    { username },
    { profile_picture },
    {
      returnDocument: "after",
      runValidators: true,
    },
  );
  return user;
}

async function deleteUser(username) {
  const user = await User.findOneAndDelete({ username });
  if (user) {
    await Favorite.deleteMany({ username });
  }
  return user;
}

async function getAllUsers() {
  const users = await User.find().select("username profile_picture");
  return users;
}

async function getUserFavoritePictures(username) {
  const urls = await Favorite.find({ username }, "image_url");
  return urls;
}

async function addFavoritePicture(username, image_url) {
  const favorite = new Favorite({ username, image_url });
  await favorite.save();
  return favorite;
}

async function removeFavoritePicture(username, image_url) {
  const favorite = await Favorite.findOneAndDelete({ username, image_url });
  return favorite;
}

module.exports = {
  changeProfilePicture,
  deleteUser,
  getAllUsers,
  getUserFavoritePictures,
  addFavoritePicture,
  removeFavoritePicture,
};
