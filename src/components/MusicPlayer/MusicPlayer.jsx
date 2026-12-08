import React, { useEffect, useRef, useState } from "react";
import "./MusicPlayer.css";

const tracks = [
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3"
];

export default function MusicPlayer() {
  const audioRef = useRef(null);

  const [playing, setPlaying] = useState(false);
  const [track, setTrack] = useState(0);

  const playMusic = async () => {
    try {
      await audioRef.current.play();
      setPlaying(true);
    } catch (error) {
      console.log("Music playback failed:", error);
      setPlaying(false);
    }
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (audio.paused) {
      await playMusic();
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  const nextTrack = () => {
    setTrack((previous) => (previous + 1) % tracks.length);
  };

  const previousTrack = () => {
    setTrack((previous) => (previous - 1 + tracks.length) % tracks.length);
  };

  useEffect(() => {
    if (playing) {
      playMusic();
    }
  }, [track]);

  useEffect(() => {
    // Attempt autoplay when the portfolio opens.
    playMusic();
  }, []);

  return (
    <div className="floating-music">
      <audio
        ref={audioRef}
        src={tracks[track]}
        preload="none"
        onEnded={nextTrack}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setPlaying(false)}
      />

      <div className="music-controls">
        <button
          type="button"
          onClick={previousTrack}
          title="Previous Track"
          aria-label="Previous track"
        >
          ⏮
        </button>

        <button
          type="button"
          onClick={toggleMusic}
          title={playing ? "Pause Music" : "Play Music"}
          aria-label={playing ? "Pause music" : "Play music"}
        >
          {playing ? "⏸" : "▶"}
        </button>

        <button
          type="button"
          onClick={nextTrack}
          title="Next Track"
          aria-label="Next track"
        >
          ⏭
        </button>

        <span className="music-label">
          {playing ? "MUSIC ON" : "MUSIC"}
        </span>
      </div>
    </div>
  );
}