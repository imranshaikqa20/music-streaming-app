import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import WaveSurfer from "wavesurfer.js";
import api from "../api";
import "../styles/playlist.css";

export default function PlaylistSongs() {
  const { id } = useParams();
  const [songs, setSongs] = useState([]);
  const [playingId, setPlayingId] = useState(null);

  const waveRefs = useRef({});

  useEffect(() => {
    loadSongs();
  }, [id]);

  // 🎵 Load playlist songs
  const loadSongs = async () => {
    try {
      const res = await api.get(`/api/playlists/${id}/songs`);
      setSongs(res.data);
    } catch (err) {
      console.error("Failed to load playlist songs", err);
    }
  };

  // ▶ ⏸ Play / Pause logic (FIXED)
  const togglePlay = (song) => {
    // Pause all other tracks
    Object.entries(waveRefs.current).forEach(([sid, ws]) => {
      if (sid !== song.id.toString()) {
        ws.pause();
      }
    });

    // Create WaveSurfer if not exists
    if (!waveRefs.current[song.id]) {
      waveRefs.current[song.id] = WaveSurfer.create({
        container: `#wave-${song.id}`,
        waveColor: "#444",
        progressColor: "#1db954",
        cursorColor: "#1db954",
        height: 80,
        barWidth: 2,
        barRadius: 2,
        normalize: true,
        responsive: true
      });

      waveRefs.current[song.id].load(song.audioUrl);

      waveRefs.current[song.id].on("finish", () => {
        setPlayingId(null);
      });
    }

    const ws = waveRefs.current[song.id];

    if (ws.isPlaying()) {
      ws.pause();
      setPlayingId(null);
    } else {
      ws.play();
      setPlayingId(song.id);
    }
  };

  return (
    <div className="playlist-container">
      <h2 className="playlist-title">Playlist Songs</h2>

      {songs.length === 0 && (
        <p style={{ color: "#aaa" }}>No songs in this playlist</p>
      )}

      {songs.map((song) => (
        <div className="song-card" key={song.id}>
          {/* TEXT + PLAY BUTTON (ABOVE WAVE) */}
          <div className="song-row">
            <button
              className="play-btn"
              onClick={() => togglePlay(song)}
            >
              {playingId === song.id ? "⏸" : "▶"}
            </button>

            <div className="song-info">
              <div className="song-title">
                {song.title}
              </div>
              <div className="song-artist">
                {song.artist}
              </div>
            </div>
          </div>

          {/* WAVEFORM (BELOW TEXT) */}
          <div className="wave-wrapper">
            <div
              id={`wave-${song.id}`}
              className="waveform"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
