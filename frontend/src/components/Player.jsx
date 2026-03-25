import React, { useEffect, useRef, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { togglePlay, playNext, playPrev } from "../redux/features/musicSlice";
import { FaPlay, FaPause, FaStepForward, FaStepBackward } from "react-icons/fa";

const Player = () => {
  const { currentSong, isPlaying } = useSelector((state) => state.music);

  const dispatch = useDispatch();
  const audioRef = useRef(null);

  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(1);

  useEffect(() => {
    if (isPlaying) audioRef.current?.play();
    else audioRef.current?.pause();
  }, [isPlaying, currentSong]);

  const handleTimeUpdate = () => {
    const current = audioRef.current.currentTime;
    const duration = audioRef.current.duration || 1;
    setProgress((current / duration) * 100);
  };

  const handleSeek = (e) => {
    const value = e.target.value;
    const duration = audioRef.current.duration;
    audioRef.current.currentTime = (value / 100) * duration;
    setProgress(value);
  };

  const handleVolume = (e) => {
    const value = e.target.value;
    setVolume(value);
    audioRef.current.volume = value;
  };

  if (!currentSong) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full bg-gray-600 text-black px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-4 w-1/4">
        <img
          src={currentSong.coverImage || "https://via.placeholder.com/50"}
          className="w-12 h-12 rounded"
        />
        <div>
          <p className="text-sm font-semibold">{currentSong.title}</p>
          <p className="text-xs text-gray-400">
            {currentSong.artist?.username}
          </p>
        </div>
      </div>

      <div className="flex flex-col items-center w-2/4">
        <div className="flex items-center gap-4 mb-2">
          <button onClick={() => dispatch(playPrev())}>
            <FaStepBackward />
          </button>

          <button
            onClick={() => dispatch(togglePlay())}
            className="bg-white text-black p-2 rounded-full"
          >
            {isPlaying ? <FaPause /> : <FaPlay />}
          </button>

          <button onClick={() => dispatch(playNext())}>
            <FaStepForward />
          </button>
        </div>

        <input
          type="range"
          min="0"
          max="100"
          value={progress}
          onChange={handleSeek}
          className="w-full"
        />
      </div>

      <div className="w-1/4 flex justify-end items-center gap-2">
        <span className="text-xs">🔊</span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={handleVolume}
        />
      </div>

      <audio
        ref={audioRef}
        src={currentSong.uri}
        onTimeUpdate={handleTimeUpdate}
      />
    </div>
  );
};

export default Player;
