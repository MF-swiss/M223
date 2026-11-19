import { Navigate, Outlet } from "react-router";

function RequireLogin({ isLoggedIn }) {
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default RequireLogin;
