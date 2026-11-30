import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Favorites from "./components/favorites";
import Gallery from "./components/gallery";
import Menu from "./components/menu";
import Users from "./components/users";

export default function App() {
  const [currentUser, setCurrentUser] = useState(JSON.parse(localStorage.getItem('current-user')) || null);

  return (
    <BrowserRouter>
      <Menu
        currentUser={currentUser}
        onCurrentUserChange={setCurrentUser}
      />

      <main className="app-content">
        <Routes>
          <Route
            path="/"
            element={<Gallery currentUser={currentUser} />}
          />
          <Route
            path="/gallery"
            element={<Gallery currentUser={currentUser} />}
          />
          <Route
            path="/gallery/:breed"
            element={<Gallery currentUser={currentUser} />}
          />
          <Route
            path="/favorites"
            element={
              <Favorites
                currentUser={currentUser}
                onCurrentUserChange={setCurrentUser}
              />
            }
          />
          <Route
            path="/users"
            element={<Users currentUser={currentUser} />}
          />
          <Route
            path="/users/:username"
            element={
              <Favorites
                currentUser={currentUser}
                onCurrentUserChange={setCurrentUser}
              />
            }
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
