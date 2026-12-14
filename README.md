# Dogs Gallery Project

A full-stack web app for browsing dog pictures by breed, saving favorites, setting a profile picture, and viewing other users' favorite collections.

## Features

- **Browse by Breed:** Fetches dog breeds and photos from the [Dog CEO API](https://dog.ceo/dog-api/).
- **User Authentication:** Sign up, log in, change password, and delete account with `bcryptjs` password hashing.
- **Favorites & Profiles:** Save/remove favorite dog pictures, set any favorite as your profile picture, and browse other users' favorite galleries.

## Tech Stack

- **Frontend:** React, React Router, Vite
- **Backend:** Node.js, Express, Mongoose (MongoDB), bcryptjs

## Project Structure

```text
dogs-gallery-project/
├── backEnd/
│   ├── controllers/   # Auth & gallery business logic
│   ├── models/        # Mongoose schemas (users, favorites)
│   ├── routes/        # Express routers (/auth, /gallery)
│   └── server.js      # Express server & MongoDB connection
└── frontEnd/
    └── src/
        ├── components/ # Home, Menu, Gallery, Favorites, Users, Picture
        └── utils/      # API client helpers
```

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- MongoDB running locally on `mongodb://localhost:27017/gallery`

### 1. Start the Backend

```bash
cd backEnd
npm install
npm start
```

The API server listens on `http://localhost:3000`.

### 2. Start the Frontend

```bash
cd frontEnd
npm install
npm run dev
```

Open the local URL printed by Vite in your browser.

## API Endpoints

### Authentication (`/auth`)
- `POST /auth/signup` — Create a new user account
- `POST /auth/login` — Log in with username and password
- `PATCH /auth/password` — Change an existing user's password

### Gallery (`/gallery`)
- `GET /gallery/users` — List all users
- `PATCH /gallery/profile` — Update a user's profile picture
- `DELETE /gallery/user/:username` — Delete a user and their favorites
- `GET /gallery/favorites/:username` — Get a user's favorite pictures
- `POST /gallery/favorite` — Add a picture to favorites
- `DELETE /gallery/favorite` — Remove a picture from favorites
