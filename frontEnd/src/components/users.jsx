import { useEffect, useState } from "react";
import { getAllUsers } from "../utiles/api";
import { useNavigate } from "react-router-dom";

const DEFAULT_AVATAR = "https://images.dog.ceo/breeds/hound-afghan/n02088094_1003.jpg";

function User({ user, onGoToFavorites }) {
  const name = user.username;
  const avatar = user.profile_picture || DEFAULT_AVATAR;

  return (
    <div className="user-card">
      <img src={avatar} alt={name} className="user-avatar" />
      <span className="user-name">{name}</span>
      <button type="button" onClick={() => onGoToFavorites(name)}>
        האהובים של {name}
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

  return (
    <div className="users-page">
      <h2>Users</h2>
      <div className="users-grid">
        {otherUsers.map((u) => (
          <User
            key={u._id || u.username}
            user={u}
            onGoToFavorites={handleGoToFavorites}
          />
        ))}
      </div>
    </div>
  );
}

export default Users;
