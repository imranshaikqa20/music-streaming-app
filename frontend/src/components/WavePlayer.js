import { useEffect, useRef, useState } from "react";
import WaveSurfer from "wavesurfer.js";

export default function WavePlayer({ url }) {
  const waveformRef = useRef(null);
  const waveSurferRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  /* =========================
     INIT WAVESURFER
  ========================= */
  useEffect(() => {
    if (!url) return;

    waveSurferRef.current = WaveSurfer.create({
      container: waveformRef.current,
      waveColor: "#555",
      progressColor: "#1DB954",
      cursorColor: "#1DB954",
      barWidth: 2,
      barGap: 2,
      height: 60,
      responsive: true,
      normalize: true,
    });

    waveSurferRef.current.load(url);

    // when audio finishes
    waveSurferRef.current.on("finish", () => {
      setIsPlaying(false);
    });

    return () => {
      if (waveSurferRef.current) {
        waveSurferRef.current.destroy();
      }
    };
  }, [url]);

  /* =========================
     PLAY / PAUSE
  ========================= */
  const togglePlay = () => {
    if (!waveSurferRef.current) return;

    waveSurferRef.current.playPause();
    setIsPlaying((prev) => !prev);
  };

  return (
    <div style={styles.container}>
      <button onClick={togglePlay} style={styles.button}>
        {isPlaying ? "⏸ Pause" : "▶ Play"}
      </button>

      <div ref={waveformRef} style={styles.waveform} />
    </div>
  );
}

/* =========================
   STYLES
========================= */

const styles = {
  container: {
    marginTop: "10px",
  },

  button: {
    backgroundColor: "#1DB954",
    border: "none",
    borderRadius: "20px",
    padding: "6px 14px",
    cursor: "pointer",
    fontWeight: "bold",
    marginBottom: "8px",
  },

  waveform: {
    width: "100%",
  },
};
