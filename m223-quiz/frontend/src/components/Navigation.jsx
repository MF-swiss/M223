import { NavLink } from "react-router";

function Navigation() {
  return (
    <nav>
      <NavLink to="/">Start</NavLink>
      <NavLink to="/quiz">Quiz</NavLink>
      <NavLink to="/questions">Fragen</NavLink>
      <NavLink to="/login">Login</NavLink>
    </nav>
  );
}

export default Navigation;
