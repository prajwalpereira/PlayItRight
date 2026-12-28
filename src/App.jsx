
import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";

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
    <div className={`app ${theme}`}>
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        search={search}
        setSearch={setSearch}
      />

      <Home search={search} />
    </div>
  );
}

export default App;
