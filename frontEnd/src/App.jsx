import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Favorites from "./components/favorites";
import Gallery from "./components/gallery";
import Menu from "./components/menu";
import Users from "./components/users";
import Home from "./components/home";

export default function App() {
  const storageData = localStorage.getItem("current-user");
  const [currentUser, setCurrentUser] = useState(
    storageData ? JSON.parse(storageData) : null,
  );

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("current-user", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("current-user");
    }
  }, [currentUser]);

  return (
    <BrowserRouter>
      <Menu currentUser={currentUser} onCurrentUserChange={setCurrentUser} />

      <main className="app-content">
        <Routes>
          <Route path="/" element={<Home />} />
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
          <Route path="/users" element={<Users currentUser={currentUser} />} />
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
