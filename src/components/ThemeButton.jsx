import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function ThemeButton() {
  const { dark, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      style={{
        position: "fixed",
        bottom: 20,
        right: 20,
        padding: "10px 18px",
        borderRadius: "10px",
        border: "1px solid rgba(0, 0, 0, 0.2)",
        background: dark ? "#222" : "#fff",
        color: dark ? "#fff" : "#222",
        zIndex: 9999,
        cursor: "pointer",
      }}
    >
      {dark ? "☀️ Claro" : "🌙 Oscuro"}
    </button>
  );
}

