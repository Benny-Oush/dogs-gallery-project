import { useEffect, useState } from "react";
import { getAllUsers } from "../utils/api";
import { useNavigate } from "react-router-dom";

const DEFAULT_AVATAR =
  "https://cdn-icons-png.flaticon.com/512/8742/8742495.png";

function User({ user, onGoToFavorites }) {
  const name = user.username.trim();
  const avatar = user.profile_picture || DEFAULT_AVATAR;

  return (
    <div className="user-card">
      <img src={avatar} alt={name} className="user-avatar" />
      <span className="user-name">{name}</span>
      <button type="button" onClick={() => onGoToFavorites(name)}>
        View favorites
      </button>
    </div>
  );
}

function Users({ currentUser }) {
  const [users, setUsers] = useState([]);
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    getAllUsers()
      .then((data) => setUsers(Array.isArray(data) ? data : []))
      .catch((e) => setErr(e.message));
  }, []);

  function handleGoToFavorites(username) {
    navigate(`/users/${encodeURIComponent(username)}`);
  }

  if (err) return <p>{err}</p>;

  const otherUsers = users.filter((u) => u.username !== currentUser?.username);

  if (!currentUser) {
    return (
      <section className="centered-message-page">
        <p className="auth-message">Log in to see the users.</p>
      </section>
    );
  }

  return (
    <div className="users-page">
      <h2>Users</h2>
      <div className="users-grid">
        {otherUsers.length > 0 ? (
          otherUsers.map((u) => (
            <User
              key={u._id || u.username}
              user={u}
              onGoToFavorites={handleGoToFavorites}
            />
          ))
        ) : (
          <p className="users-empty-message">No other users yet</p>
        )}
      </div>
    </div>
  );
}

export default Users;
