import { useState } from "react";
import { useNavigate } from "react-router";

function LoginPage({ isLoggedIn, onLogin, onLogout }) {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    // Achtung: Diese Zeile kann jeder im Browser lesen.
    if (name === "admin" && password === "quiz") {
      onLogin();
      navigate("/questions");
    } else {
      setError("Name oder Passwort stimmt nicht.");
    }
  }

  if (isLoggedIn) {
    return (
      <section>
        <h2>Login</h2>
        <p>Du bist angemeldet.</p>
        <button onClick={onLogout}>Abmelden</button>
      </section>
    );
  }

  return (
    <section>
      <h2>Login</h2>

      {error && <p className="alert alert-error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="password">Passwort</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="row row-end">
          <button type="submit" className="btn-primary">
            Anmelden
          </button>
        </div>
      </form>
    </section>
  );
}

export default LoginPage;
