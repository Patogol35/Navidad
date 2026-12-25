import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function ThemeButton() {
  const { dark, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        padding: "10px 18px",
        borderRadius: "10px",
        border: "none",
        cursor: "pointer",
        zIndex: 9999,
        fontSize: "15px",
        fontWeight: "600",
        background: dark ? "#ffffff" : "#222222",
        color: dark ? "#222222" : "#ffffff",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.25)",
      }}
    >
      {dark ? "☀️ Claro" : "🌙 Oscuro"}
    </button>
  );
}

