import { useState } from "react";
import { useNavigate } from "react-router";

import { useAuth } from "../auth/useAuth";

function LoginPage() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const { auth, login, logout } = useAuth();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (name === "admin" && password === "quiz") {
      login({
        username: name,
        role: "ADMIN",
        token: "demo-token",
      });

      navigate("/questions");
    } else {
      setError("Name oder Passwort stimmt nicht.");
    }
  }

  if (auth) {
    return (
      <section>
        <h2>Login</h2>
        <p>Du bist angemeldet als {auth.username}.</p>

        <button onClick={logout}>
          Abmelden
        </button>
      </section>
    );
  }

  return (
    <section>
      <h2>Login</h2>

      {error && (
        <p className="alert alert-error">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="name">Name</label>

          <input
            id="name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
          />
        </div>

        <div className="field">
          <label htmlFor="password">
            Passwort
          </label>

          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />
        </div>

        <div className="row row-end">
          <button
            type="submit"
            className="btn-primary"
          >
            Anmelden
          </button>
        </div>
      </form>
    </section>
  );
}

export default LoginPage;