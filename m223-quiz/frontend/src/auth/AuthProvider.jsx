import { useState } from "react";
import AuthContext from "./AuthContext";

export default function AuthProvider({ children }) {
  const [auth, setAuth] = useState(null);

  function login(authData) {
    setAuth(authData);
    sessionStorage.setItem("auth", JSON.stringify(authData));
  }

  function logout() {
    setAuth(null);
    sessionStorage.removeItem("auth");
  }

return (
  <AuthContext.Provider
    value={{
      auth,
      login,
      logout,
    }}
  >
    {children}
  </AuthContext.Provider>
)}