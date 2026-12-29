
import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import GamePage from "./pages/GamePage";

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("playitright-theme") || "dark";
  });

  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("playitright-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) =>
      current === "dark" ? "light" : "dark"
    );
  };

  return (
    <BrowserRouter>
      <div className={`app ${theme}`}>
        <Navbar
          theme={theme}
          toggleTheme={toggleTheme}
          search={search}
          setSearch={setSearch}
        />

        <Routes>
          <Route
            path="/"
            element={<Home search={search} />}
          />

          <Route
            path="/games/:gameId"
            element={<GamePage />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
