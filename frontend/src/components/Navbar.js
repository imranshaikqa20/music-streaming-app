import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("authUser");
    navigate("/login", { replace: true });
  };

  return (
    <div
      style={{
        height: "60px",
        background: "#121212",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
      }}
    >
      <div
        style={{ cursor: "pointer", color: "#1db954", fontWeight: "bold" }}
        onClick={() => navigate("/search")}
      >
        🎵 MusicApp
      </div>

      <div>
        <button
          onClick={logout}
          style={{
            background: "#1db954",
            border: "none",
            padding: "6px 12px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}
