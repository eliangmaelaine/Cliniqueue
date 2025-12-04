import { BrowserRouter as Router, useLocation } from "react-router-dom";
import "./App.css";
import AppRouter from "./modules/route/routes";
import NavigationBar from "./modules/navbar/navbar";
import Footer from "./modules/footer/footer";
import React from "react";
import { secureStorage } from "./services/securestorage.service";

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

function AppContent() {
  const location = useLocation();

  const storedUser = secureStorage.get("account");
  const user = storedUser ? JSON.parse(storedUser) : null;

  const hideModule = location.pathname === "/login" || location.pathname === "/register" || !user;

  return (
    <div className="app-container">
      {!hideModule && <NavigationBar />}

      <main className="app-main">
        <AppRouter />
      </main>

      {!hideModule && <Footer />}
    </div>
  );
}

export default App;
