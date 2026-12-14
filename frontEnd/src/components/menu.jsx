import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { changePassword, deleteUser, login, signup } from "../utils/api";

const DEFAULT_AVATAR =
  "https://cdn-icons-png.flaticon.com/512/8742/8742495.png";

export default function Menu({ currentUser, onCurrentUserChange }) {
  const menuRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [authMode, setAuthMode] = useState(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [changePassOpen, setChangePassOpen] = useState(false);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [notice, setNotice] = useState("");

  const loggedIn = Boolean(currentUser?.username);
  const displayName = loggedIn ? currentUser.username : "guest";
  const avatar = loggedIn
    ? currentUser.profile_picture || DEFAULT_AVATAR
    : DEFAULT_AVATAR;

  useEffect(() => {
    function handleOutsideClick(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
        setAuthMode(null);
        setChangePassOpen(false);
        setError("");
        setNotice("");
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  function resetPasswordForm() {
    setOldPassword("");
    setNewPassword("");
    setConfirmNewPassword("");
    setError("");
  }

  async function handleChangePassword(event) {
    event.preventDefault();

    if (!oldPassword || !newPassword) {
      setError("Please fill in all password fields.");
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setError("New passwords do not match.");
      return;
    }

    setBusy(true);
    setError("");
    setNotice("");

    try {
      await changePassword(currentUser.username, oldPassword, newPassword);
      resetPasswordForm();
      setChangePassOpen(false);
      setNotice("Password changed successfully.");
    } catch (err) {
      setError(err.message || "Could not change password.");
    } finally {
      setBusy(false);
    }
  }

  function resetForm() {
    setUsername("");
    setPassword("");
    setConfirmPassword("");
    setError("");
  }

  function openAuth(mode) {
    setAuthMode(mode);
    setError("");
    setNotice("");
    setPassword("");
    setConfirmPassword("");
  }

  async function handleAuthSubmit(event) {
    event.preventDefault();

    const name = username.trim();
    if (!name || !password) {
      setError("Please enter a username and password.");
      return;
    }

    if (authMode === "signup") {
      if (name.length < 3) {
        setError("Username must be at least 3 characters.");
        return;
      }
      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
    }

    setBusy(true);
    setError("");
    setNotice("");

    try {
      const user =
        authMode === "signup"
          ? await signup(name, password)
          : await login(name, password);

      onCurrentUserChange(user);
      resetForm();
      setAuthMode(null);
      setMenuOpen(false);
    } catch (err) {
      setError(
        err.message ||
          (authMode === "signup" ? "Sign up failed." : "Login failed."),
      );
    } finally {
      setBusy(false);
    }
  }

  function handleLogout() {
    onCurrentUserChange(null);
    resetForm();
    resetPasswordForm();
    setAuthMode(null);
    setChangePassOpen(false);
    setNotice("");
    setMenuOpen(false);
  }

  async function handleDeleteUser() {
    if (!window.confirm(`Delete the account "${currentUser.username}"?`)) {
      return;
    }

    setBusy(true);
    setError("");
    setNotice("");

    try {
      await deleteUser(currentUser.username);
      onCurrentUserChange(null);
      resetPasswordForm();
      setAuthMode(null);
      setChangePassOpen(false);
      setMenuOpen(false);
    } catch (err) {
      setError(err.message || "Could not delete the account.");
    } finally {
      setBusy(false);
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

      <div className="menu-user" ref={menuRef}>
        <button
          type="button"
          className="user-summary"
          onClick={() => {
            setMenuOpen((open) => {
              if (open) {
                setAuthMode(null);
                setChangePassOpen(false);
                setError("");
                setNotice("");
              }
              return !open;
            });
          }}
        >
          <img src={avatar} alt="" className="menu-avatar" />
          <span>{displayName}</span>
        </button>

        {menuOpen && (
          <div className="user-menu">
            {loggedIn ? (
              changePassOpen ? (
                <form onSubmit={handleChangePassword} className="login-form">
                  <input
                    type="password"
                    value={oldPassword}
                    onChange={(event) => setOldPassword(event.target.value)}
                    placeholder="Current password"
                    autoFocus
                  />
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(event) => setNewPassword(event.target.value)}
                    placeholder="New password"
                  />
                  <input
                    type="password"
                    value={confirmNewPassword}
                    onChange={(event) =>
                      setConfirmNewPassword(event.target.value)
                    }
                    placeholder="Confirm new password"
                  />
                  <button type="submit" disabled={busy}>
                    {busy ? "Saving..." : "Save password"}
                  </button>
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => {
                      setChangePassOpen(false);
                      resetPasswordForm();
                    }}
                    disabled={busy}
                  >
                    Cancel
                  </button>
                  {error && (
                    <p className="menu-notification error" role="alert">
                      {error}
                    </p>
                  )}
                </form>
              ) : (
                <>
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => {
                      setChangePassOpen(true);
                      setNotice("");
                      setError("");
                    }}
                    disabled={busy}
                  >
                    Change password
                  </button>
                  <button type="button" onClick={handleLogout} disabled={busy}>
                    Logout
                  </button>
                  <button
                    type="button"
                    className="danger-button"
                    onClick={handleDeleteUser}
                    disabled={busy}
                  >
                    {busy ? "Deleting..." : "Delete account"}
                  </button>
                  {notice && (
                    <p className="menu-notification success" role="status">
                      {notice}
                    </p>
                  )}
                  {error && (
                    <p className="menu-notification error" role="alert">
                      {error}
                    </p>
                  )}
                </>
              )
            ) : !authMode ? (
              <>
                <button type="button" onClick={() => openAuth("login")}>
                  Login
                </button>
                <button type="button" onClick={() => openAuth("signup")}>
                  Sign up
                </button>
              </>
            ) : (
              <form onSubmit={handleAuthSubmit} className="login-form">
                <input
                  type="text"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  placeholder="Username"
                  autoFocus
                />
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Password"
                />
                {authMode === "signup" && (
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    placeholder="Confirm password"
                  />
                )}
                <button type="submit" disabled={busy}>
                  {busy
                    ? authMode === "signup"
                      ? "Signing up..."
                      : "Logging in..."
                    : authMode === "signup"
                      ? "Sign up"
                      : "Login"}
                </button>
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() =>
                    openAuth(authMode === "login" ? "signup" : "login")
                  }
                  disabled={busy}
                >
                  {authMode === "login"
                    ? "Need an account? Sign up"
                    : "Have an account? Login"}
                </button>
                {error && (
                  <p className="menu-notification error" role="alert">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        )}
      </div>
    </header>
  );
}