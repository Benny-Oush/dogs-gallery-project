import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  deleteUser,
  loginOrCreateUser,
  login,
  signup,
  changePassword,
} from "../utils/api";

const DEFAULT_AVATAR =
  "https://cdn-icons-png.flaticon.com/512/8742/8742495.png";

export default function Menu({ currentUser, onCurrentUserChange }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const loggedIn = Boolean(currentUser?.username);
  const displayName = loggedIn ? currentUser.username : "guest";
  const avatar = loggedIn
    ? currentUser.profile_picture || DEFAULT_AVATAR
    : DEFAULT_AVATAR;

  async function handleLogin(event) {
    event.preventDefault();

    const name = username.trim();
    if (!name) {
      setError("Please enter a username.");
      return;
    }

    setBusy(true);
    setError("");

    try {
      const user = await loginOrCreateUser(name);
      onCurrentUserChange(user);
      localStorage.setItem("current-user", JSON.stringify(user));
      setUsername("");
      setLoginOpen(false);
      setMenuOpen(false);
    } catch (err) {
      setError(err.message || "Login failed.");
    } finally {
      setBusy(false);
    }
  }

  function handleLogout() {
    localStorage.removeItem("current-user");
    onCurrentUserChange(null);
    setLoginOpen(false);
    setMenuOpen(false);
  }

  async function handleDeleteUser() {
    if (!window.confirm(`Delete the account "${currentUser.username}"?`)) {
      return;
    }

    setBusy(true);
    setError("");

    try {
      await deleteUser(currentUser.username);
      onCurrentUserChange(null);
      setLoginOpen(false);
      setMenuOpen(false);
    } catch (err) {
      setError(err.message || "Could not delete the account.");
    } finally {
      setBusy(false);
    }
  }

  function openLogin() {
    setLoginOpen(true);
    setError("");
  }

  function handleUserBlur(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setMenuOpen(false);
      setLoginOpen(false);
    }
  }

  return (
    <header className="top-menu">
      <nav className="menu-nav" aria-label="Main navigation">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/gallery">Gallery</NavLink>
        <NavLink to="/favorites">Favorites</NavLink>
        <NavLink to="/users">Users</NavLink>
      </nav>

      <div className="menu-user" onBlur={handleUserBlur}>
        <button
          type="button"
          className="user-summary"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <img src={avatar} alt="" className="menu-avatar" />
          <span>{displayName}</span>
        </button>

        {menuOpen && (
          <div className="user-menu">
            {loggedIn ? (
              <>
                <button type="button" onClick={handleLogout} disabled={busy}>
                  Logout
                </button>
                <button
                  type="button"
                  onClick={handleDeleteUser}
                  disabled={busy}
                >
                  {busy ? "Deleting..." : "Delete account"}
                </button>
                {error && <p role="alert">{error}</p>}
              </>
            ) : (
              <>
                {!loginOpen ? (
                  <button type="button" onClick={openLogin}>
                    Login
                  </button>
                ) : (
                  <form onSubmit={handleLogin} className="login-form">
                    <input
                      type="text"
                      value={username}
                      onChange={(event) => setUsername(event.target.value)}
                      placeholder="Username"
                      autoFocus
                    />
                    <button type="submit" disabled={busy}>
                      {busy ? "Logging in..." : "Login"}
                    </button>
                    {error && <p role="alert">{error}</p>}
                  </form>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
