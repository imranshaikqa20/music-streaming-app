import "../styles/Sidebar.css";

export default function Sidebar({ playlists = [] }) {
  return (
    <div className="sidebar">
      <h3>🎧 My Playlists</h3>

      {playlists.length === 0 ? (
        <p style={{ color: "#777" }}>No playlists</p>
      ) : (
        playlists.map((p) => (
          <div key={p.id} className="playlist-item">
            {p.name}
          </div>
        ))
      )}
    </div>
  );
}
