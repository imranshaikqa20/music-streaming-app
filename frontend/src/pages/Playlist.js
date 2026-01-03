import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import WavePlayer from "../components/WavePlayer";
import "../styles/playlist.css";

export default function Playlist() {
  const navigate = useNavigate();

  const [playlists, setPlaylists] = useState([]);
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const [selectedPlaylist, setSelectedPlaylist] = useState(null);
  const [songs, setSongs] = useState([]);

  const user = JSON.parse(localStorage.getItem("authUser"));

  /* =========================
     LOAD PLAYLISTS
  ========================= */
  const loadPlaylists = async () => {
    if (!user?.id) return;

    try {
      const res = await api.get(`/api/playlists/user/${user.id}`);
      setPlaylists(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Load playlists failed", err);
      setPlaylists([]);
    }
  };

  useEffect(() => {
    loadPlaylists();
  }, []);

  /* =========================
     CREATE PLAYLIST
  ========================= */
  const createPlaylist = async () => {
    if (!name.trim()) {
      setError("Playlist name is required");
      return;
    }

    try {
      setError("");
      await api.post(`/api/playlists/user/${user.id}`, { name });
      setName("");
      loadPlaylists();
    } catch (err) {
      console.error("Create playlist failed", err);
      setError("Failed to create playlist");
    }
  };

  /* =========================
     LOAD SONGS
  ========================= */
  const openPlaylist = async (playlist) => {
    setSelectedPlaylist(playlist);

    try {
      const res = await api.get(`/api/playlists/${playlist.id}/songs`);
      setSongs(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Load songs failed", err);
      setSongs([]);
    }
  };

  /* =========================
     DELETE PLAYLIST 🗑
  ========================= */
  const deletePlaylist = async (playlistId) => {
    const confirm = window.confirm(
      "Are you sure you want to delete this playlist?"
    );
    if (!confirm) return;

    try {
      await api.delete(`/api/playlists/${playlistId}`);

      // Reset UI if deleted playlist was open
      if (selectedPlaylist?.id === playlistId) {
        setSelectedPlaylist(null);
        setSongs([]);
      }

      loadPlaylists();
    } catch (err) {
      console.error("Delete playlist failed", err);
      alert("Failed to delete playlist");
    }
  };

  return (
    <div className="playlist-page">

      {/* 🔙 BACK */}
      <button className="back-btn" onClick={() => navigate("/search")}>
        ← Back to Search
      </button>

      <h2>Your Playlists</h2>

      {/* CREATE PLAYLIST */}
      <div className="create-playlist">
        <input
          placeholder="New playlist name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={createPlaylist}>Create</button>
      </div>

      {error && <p className="error">{error}</p>}

      {/* PLAYLIST LIST */}
      <div className="playlist-list">
        {playlists.length === 0 ? (
          <p className="empty">No playlists yet</p>
        ) : (
          playlists.map((p) => (
            <div key={p.id} className="playlist-card">
              <span onClick={() => openPlaylist(p)}>
                🎵 {p.name}
              </span>

              {/* 🗑 DELETE BUTTON */}
              <button
                className="delete-btn"
                onClick={() => deletePlaylist(p.id)}
              >
                🗑
              </button>
            </div>
          ))
        )}
      </div>

      {/* SONGS */}
      {selectedPlaylist && (
        <div className="playlist-songs">
          <h3>{selectedPlaylist.name} – Songs</h3>

          {songs.length === 0 ? (
            <p className="empty">No songs in this playlist</p>
          ) : (
            songs.map((song) => (
              <div key={song.id} className="song-row">
                <div className="song-info">
                  🎶 <strong>{song.songName}</strong> – {song.artistName}
                </div>

                <WavePlayer url={song.audioUrl} />
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
