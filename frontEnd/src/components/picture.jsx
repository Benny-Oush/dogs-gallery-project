import { useState } from "react";
import {
  addFavorite,
  changeProfilePicture,
  removeFavorite,
} from "../utiles/api";

export default function Picture({
  imageUrl,
  currentUser,
  isFavorite = false,
  onFavoriteChange,
  onProfilePictureChange,
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function performAction(action) {
    if (!currentUser?.username || !imageUrl || busy) return;

    setBusy(true);
    setError("");
    try {
      await action();
    } catch (err) {
      setError(err.message || "Action failed, please try again.");
    } finally {
      setBusy(false);
    }
  }

  function handleAddFavorite() {
    return performAction(async () => {
      await addFavorite(currentUser.username, imageUrl);
      onFavoriteChange?.(imageUrl, true);
    });
  }

  function handleRemoveFavorite() {
    return performAction(async () => {
      await removeFavorite(currentUser.username, imageUrl);
      onFavoriteChange?.(imageUrl, false);
    });
  }

  function handleSetProfilePicture() {
    return performAction(async () => {
      const updatedUser = await changeProfilePicture(
        currentUser.username,
        imageUrl,
      );
      onProfilePictureChange?.(updatedUser);
    });
  }

  return (
    <article className="picture-card">
      <img className="picture-image" src={imageUrl} alt="dog" loading="lazy" />

      {currentUser?.username && (
        <div className="picture-actions">
          {isFavorite ? (
            <>
              <button type="button" onClick={handleRemoveFavorite} disabled={busy}>
                    Remove favorite
              </button>
              <button
                type="button"
                onClick={handleSetProfilePicture}
                disabled={busy}
              >
                Set as profile picture
              </button>
            </>
          ) : (
            <button type="button" onClick={handleAddFavorite} disabled={busy}>
              Add to favorites
            </button>
          )}
        </div>
      )}

      {error && <p role="alert" className="picture-error">{error}</p>}
    </article>
  );
}
