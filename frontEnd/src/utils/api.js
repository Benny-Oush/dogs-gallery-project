const baseURL = "http://localhost:3000/gallery";
const authURL = "http://localhost:3000/authentication";
const dogApiURL = "https://dog.ceo/api";

async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: { "content-type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  const data = await res.json();

  if (!res.ok || data.success === false) {
    throw new Error(data.error || "Request failed");
  }
  return data;
}

async function login(username, password) {
  const data = await request(`${authURL}/login`, {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
  return data.user;
}

async function signup(username, password) {
  const data = await request(`${authURL}/signup`, {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
  return data.user;
}

async function changePassword(username, old_password, new_password) {
  const data = await request(`${authURL}/password`, {
    method: "PATCH",
    body: JSON.stringify({ username, old_password, new_password }),
  });
  return data;
}

async function getAllUsers() {
  const data = await request(`${baseURL}/users`);
  return data.users;
}

async function changeProfilePicture(username, profile_picture) {
  const data = await request(`${baseURL}/profile`, {
    method: "PATCH",
    body: JSON.stringify({ username, profile_picture }),
  });
  return data.result;
}

async function deleteUser(username) {
  const data = await request(
    `${baseURL}/user/${encodeURIComponent(username)}`,
    {
      method: "DELETE",
    },
  );
  return data.result;
}

async function getUserFavorites(username) {
  const data = await request(
    `${baseURL}/favorites/${encodeURIComponent(username)}`,
  );
  return data.favorites;
}

async function addFavorite(username, image_url) {
  const data = await request(`${baseURL}/favorite`, {
    method: "POST",
    body: JSON.stringify({ username, image_url }),
  });
  return data.favorite;
}

async function removeFavorite(username, image_url) {
  const data = await request(`${baseURL}/favorite`, {
    method: "DELETE",
    body: JSON.stringify({ username, image_url }),
  });
  return data.result;
}

async function getAllBreeds() {
  const res = await fetch(`${dogApiURL}/breeds/list/all`);
  const data = await res.json();
  if (!res.ok || data.status !== "success") {
    throw new Error("Failed to fetch breeds");
  }
  return Object.keys(data.message);
}

async function getBreedImages(breed) {
  const res = await fetch(
    `${dogApiURL}/breed/${encodeURIComponent(breed)}/images`,
  );
  const data = await res.json();
  if (!res.ok || data.status !== "success") {
    throw new Error("Failed to fetch breed images");
  }
  return data.message;
}

export {
  login,
  signup,
  changePassword,
  getAllUsers,
  changeProfilePicture,
  deleteUser,
  getUserFavorites,
  addFavorite,
  removeFavorite,
  getAllBreeds,
  getBreedImages,
};
