import { useState } from "react";

import { LoginPage } from "./pages/LoginPage.jsx";
import { DashboardPage } from "./pages/DashboardPage.jsx";
import {
  clearAuthSession,
  getStoredToken,
  getStoredUser,
  saveAuthSession,
} from "./services/authStorage.js";

export default function App() {
  const [token, setToken] = useState(getStoredToken());
  const [user, setUser] = useState(getStoredUser());

  function handleLogin(accessToken, currentUser) {
    saveAuthSession(accessToken, currentUser);
    setToken(accessToken);
    setUser(currentUser);
  }

  function handleLogout() {
    clearAuthSession();
    setToken(null);
    setUser(null);
  }

  if (!token) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return <DashboardPage token={token} user={user} onLogout={handleLogout} />;
}
