import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getAllBreeds, getBreedImages, getUserFavorites } from "../utiles/api";
import Picture from "./picture";

export default function Gallery({ currentUser }) {
  const { breed: routeBreed } = useParams();
  const navigate = useNavigate();
  const breed = routeBreed || localStorage.getItem("current-breed") || "";

  const [breeds, setBreeds] = useState([]);
  const [images, setImages] = useState([]);
  const [loadingBreeds, setLoadingBreeds] = useState(true);
  const [loadedBreed, setLoadedBreed] = useState("");
  const [error, setError] = useState("");
  const [savedImages, setSavedImages] = useState(() => new Set());
  const loadingImages = Boolean(breed) && loadedBreed !== breed;

  useEffect(() => {
    let active = true;

    getAllBreeds()
      .then((items) => {
        if (active) setBreeds(items);
      })
      .catch((err) => {
        if (active) setError(err.message || "Could not load dog breeds.");
      })
      .finally(() => {
        if (active) setLoadingBreeds(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;

    if (!currentUser?.username) {
      Promise.resolve().then(() => {
        if (active) setSavedImages(new Set());
      });
      return () => {
        active = false;
      };
    }

    getUserFavorites(currentUser.username)
      .then((items) => {
        if (active) {
          setSavedImages(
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
        if (active) setSavedImages(new Set());
      });

    return () => {
      active = false;
    };
  }, [currentUser?.username]);

  useEffect(() => {
    let active = true;

    if (!breed) {
      return () => {
        active = false;
      };
    }

    getBreedImages(breed.toLowerCase())
      .then((items) => {
        if (active) {
          setImages(Array.isArray(items) ? items : []);
          setError("");
          setLoadedBreed(breed);
          localStorage.setItem("current-breed", breed);
        }
      })
      .catch((err) => {
        if (active) {
          setImages([]);
          setError(err.message || `Could not load ${breed} pictures.`);
          setLoadedBreed(breed);
        }
      });

    return () => {
      active = false;
    };
  }, [breed]);

  function handleBreedChange(event) {
    const nextBreed = event.target.value;
    if (nextBreed) navigate(`/gallery/${encodeURIComponent(nextBreed)}`);
  }

  function handleFavoriteChange(imageUrl, isFavorite) {
    setSavedImages((previous) => {
      const next = new Set(previous);
      if (isFavorite) next.add(imageUrl);
      else next.delete(imageUrl);
      return next;
    });
  }

  return (
    <section className="gallery-page" aria-labelledby="gallery-heading">
      <h1 id="gallery-heading">Dog gallery</h1>

      <label htmlFor="gallery-breed">Choose a breed</label>
      <select
        id="gallery-breed"
        value={breed.toLowerCase()}
        onChange={handleBreedChange}
        disabled={loadingBreeds}
      >
        <option value="">Select a breed</option>
        {breeds.map((item) => (
          <option value={item} key={item}>
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </option>
        ))}
      </select>

      {error && <p role="alert">{error}</p>}
      {loadingImages && breed && <p>Loading {breed} pictures…</p>}
      {!loadingImages && !breed && <p>Select a breed to view pictures.</p>}
      {!loadingImages && breed && !error && images.length === 0 && (
        <p>No pictures found for this breed.</p>
      )}

      {breed && loadedBreed === breed && images.length > 0 && (
        <div className="pictures-grid">
          {images.map((imageUrl) => (
            <Picture
              key={imageUrl}
              imageUrl={imageUrl}
              currentUser={currentUser}
              isFavorite={savedImages.has(imageUrl)}
              onFavoriteChange={handleFavoriteChange}
            />
          ))}
        </div>
      )}
    </section>
  );
}
