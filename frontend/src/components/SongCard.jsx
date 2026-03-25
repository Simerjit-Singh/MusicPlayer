import React from "react";
import { FaPlay } from "react-icons/fa";

const SongCard = ({ song, onPlay }) => {
  return (
    <div
      className="bg-gray-900 p-4 rounded cursor-pointer hover:bg-gray-800"
      onClick={() => {
        onPlay(song);
      }}
    >
      <img
        src={
          song.coverImage && song.coverImage !== ""
            ? song.coverImage
            : "https://via.placeholder.com/150"
        }
        alt="cover"
        className="w-full h-40 object-cover rounded mb-3"
      />
      <div className="flex flex-col">
        <h3 className="text-lg font-semibold">{song.title}</h3>

        <p className="text-sm text-gray-400">{song.artist?.username}</p>
      </div>
      <button
        onClick={() => onPlay(song)}
        className="bg-green-500 rounded-full p-3 cursor-pointer mt-2 left-65 static"
      >
        <FaPlay />
      </button>
    </div>
  );
};

export default SongCard;
