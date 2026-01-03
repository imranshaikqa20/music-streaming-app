import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import WaveSurfer from "wavesurfer.js";
import api from "../api";
import "../styles/Search.css";

export default function Search() {
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [songs, setSongs] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [currentSong, setCurrentSong] = useState(null);

  const waveRefs = useRef({});
  const activeWave = useRef(null);

  // 🔑 Logged-in user (ID-based backend)
  const user = JSON.parse(localStorage.getItem("authUser"));

  /* =========================
     LOGOUT
  ========================= */
  const logout = () => {
    localStorage.removeItem("authUser");
    navigate("/login", { replace: true });
  };

  /* =========================
     FETCH PLAYLISTS (UPDATED)
  ========================= */
  useEffect(() => {
    const loadPlaylists = async () => {
      if (!user?.id) return;

      try {
        const res = await api.get(
          `/api/playlists/user/${user.id}`
        );
        setPlaylists(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Failed to load playlists", err);
        setPlaylists([]);
      }
    };

    loadPlaylists();
  }, [user?.id]);

  /* =========================
     SEARCH (JAMENDO)
  ========================= */
  const searchSongs = async () => {
    if (!query.trim()) return;

    try {
      const res = await api.get("/api/jamendo/search", {
        params: { q: query },
      });

      const data =
        typeof res.data === "string" ? JSON.parse(res.data) : res.data;

      setSongs(Array.isArray(data.results) ? data.results : []);
    } catch (err) {
      console.error("Search failed", err);
      setSongs([]);
    }
  };

  /* =========================
     PLAY / PAUSE (INLINE)
  ========================= */
  const togglePlay = (song) => {
    if (activeWave.current && activeWave.current.songId !== song.id) {
      activeWave.current.wave.destroy();
      activeWave.current = null;
    }

    if (activeWave.current && activeWave.current.songId === song.id) {
      activeWave.current.wave.isPlaying()
        ? activeWave.current.wave.pause()
        : activeWave.current.wave.play();
      return;
    }

    const container = waveRefs.current[song.id];
    if (!container || !song.audio) return;

    const wave = WaveSurfer.create({
      container,
      waveColor: "#1db954",
      progressColor: "#1ed760",
      height: 50,
      barWidth: 2,
      cursorColor: "transparent",
      normalize: true,
    });

    wave.load(song.audio);
    wave.on("ready", () => wave.play());

    activeWave.current = { wave, songId: song.id };
    setCurrentSong(song);
  };

  /* =========================
     ADD TO PLAYLIST (ALREADY MATCHES BACKEND)
  ========================= */
  const addToPlaylist = async (playlistId, song) => {
    if (!playlistId) return;

    try {
      await api.post(`/api/playlists/${playlistId}/songs`, {
        title: song.name,
        artist: song.artist_name,
        audioUrl: song.audio,
      });

      alert("✅ Song added to playlist");
    } catch (err) {
      console.error("Add to playlist failed", err);
      alert("❌ Failed to add song");
    }
  };

  return (
    <>
      {/* ================= TOP BAR ================= */}
      <div className="top-bar">
        <div className="logo" onClick={() => navigate("/search")}>
          🎵 MusicApp
        </div>

        <div className="top-actions">
          <button onClick={() => navigate("/playlist")}>
            Playlists
          </button>

          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </div>
      </div>

      {/* ================= MAIN LAYOUT ================= */}
      <div className="search-layout">
        {/* SIDEBAR */}
        <aside className="playlist-sidebar">
          <h3>Your Playlists</h3>

          {playlists.length === 0 && (
            <p className="playlist-item">No playlists</p>
          )}

          {playlists.map((p) => (
            <div key={p.id} className="playlist-item">
              {p.name}
            </div>
          ))}
        </aside>

        {/* MAIN CONTENT */}
        <main className="search-main">
          {/* SEARCH BAR */}
          <div className="search-bar">
            <input
              placeholder="Search songs..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && searchSongs()}
            />
            <button onClick={searchSongs}>Search</button>
          </div>

          {/* SONG LIST */}
          <div className="song-list">
            {songs.map((song) => (
              <div key={song.id} className="song-row">
                <div className="song-top">
                  <span
                    className="play-icon"
                    onClick={() => togglePlay(song)}
                  >
                    {currentSong?.id === song.id ? "⏸" : "▶"}
                  </span>

                  <div>
                    <div className="song-title">{song.name}</div>
                    <div className="song-artist">
                      {song.artist_name}
                    </div>
                  </div>

                  <select
                    onChange={(e) =>
                      addToPlaylist(e.target.value, song)
                    }
                  >
                    <option value="">Add to playlist</option>
                    {playlists.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* INLINE WAVEFORM */}
                <div
                  className="inline-wave"
                  ref={(el) =>
                    (waveRefs.current[song.id] = el)
                  }
                />
              </div>
            ))}
          </div>
        </main>
      </div>

      {/* ================= BOTTOM PLAYER ================= */}
      {currentSong && (
        <div className="bottom-player">
          <div>
            <strong>{currentSong.name}</strong>
            <div className="artist">
              {currentSong.artist_name}
            </div>
          </div>

          <button onClick={() => togglePlay(currentSong)}>
            ⏯
          </button>
        </div>
      )}
    </>
  );
}
