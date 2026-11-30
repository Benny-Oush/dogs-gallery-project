import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getUserFavorites } from "../utils/api";
import Picture from "./picture";

export default function Favorites({ currentUser, onCurrentUserChange }) {
  const { username: routeUsername } = useParams();
  const username = routeUsername || currentUser?.username;
  const isOwnFavorites = Boolean(
    currentUser?.username && currentUser.username === username,
  );

  const [favorites, setFavorites] = useState([]);
  const [error, setError] = useState("");
  const [loadedUsername, setLoadedUsername] = useState("");
  const [currentUserFavorites, setCurrentUserFavorites] = useState(new Set());
  const loading = Boolean(username) && loadedUsername !== username;

  useEffect(() => {
    let active = true;

    if (!username) {
      return () => {
        active = false;
      };
    }

    getUserFavorites(username)
      .then((items) => {
        if (active) {
          setFavorites(Array.isArray(items) ? items : []);
          setError("");
          setLoadedUsername(username);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message || "Could not load favorites.");
          setLoadedUsername(username);
        }
      });

    return () => {
      active = false;
    };
  }, [username]);

  useEffect(() => {
    let active = true;
    if (!currentUser?.username) {
      return () => {
        active = false;
      };
    }

    getUserFavorites(currentUser.username)
      .then((items) => {
        if (active) {
          setCurrentUserFavorites(
            new Set(
              (items || [])
                .map((item) =>
                  typeof item === "string" ? item : item.image_url,
                )
                .filter(Boolean),
            ),
          );
        }
      })
      .catch(() => {
        if (active) setCurrentUserFavorites(new Set());
      });

    return () => {
      active = false;
    };
  }, [currentUser?.username]);

  function handleFavoriteChange(imageUrl, isFavorite) {
    setCurrentUserFavorites((items) => {
      const next = new Set(items);
      if (isFavorite) next.add(imageUrl);
      else next.delete(imageUrl);
      return next;
    });
    if (isOwnFavorites && !isFavorite) {
      setFavorites((items) =>
        items.filter(
          (item) =>
            (typeof item === "string" ? item : item.image_url) !== imageUrl,
        ),
      );
    }
  }

  if (!username) {
    return (
      <section className="centered-message-page">
        <p className="auth-message">Log in to view your favorites.</p>
      </section>
    );
  }
  if (loading)
    return (
      <section className="favorites-page">
        <p>Loading favorites…</p>
      </section>
    );
  if (error && favorites.length === 0) {
    return (
      <section className="favorites-page">
        <p role="alert">{error}</p>
      </section>
    );
  }

  return (
    <section className="favorites-page" aria-labelledby="favorites-heading">
      <h1 id="favorites-heading">
        {isOwnFavorites ? "My favorites" : `${username}'s favorites`}
      </h1>
      {error && <p role="alert">{error}</p>}
      {favorites.length === 0 ? (
        <p>No favorite pictures yet.</p>
      ) : (
        <div className="pictures-grid">
          {favorites.map((favorite) => {
            const imageUrl =
              typeof favorite === "string" ? favorite : favorite.image_url;
            if (!imageUrl) return null;

            return (
              <Picture
                key={imageUrl}
                imageUrl={imageUrl}
                currentUser={currentUser}
                isFavorite={
                  isOwnFavorites || currentUserFavorites.has(imageUrl)
                }
                canRemoveFavorite={isOwnFavorites}
                onFavoriteChange={handleFavoriteChange}
                onProfilePictureChange={onCurrentUserChange}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}
