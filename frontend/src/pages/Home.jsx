import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import API from "../services/api";
import { setCurrentSong, setSongs } from "../redux/features/musicSlice";
import SongCard from "../components/SongCard";

const Home = () => {
  const dispatch = useDispatch();

  const songs = useSelector((state) => state.music.songs);

  const handlePlay = (song) => {
    dispatch(setCurrentSong(song));
  };

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const res = await API.get("/music");
        dispatch(setSongs(res.data.musics));
      } catch (err) {
        console.log(err);
      }
    };

    fetchSongs();
  }, []);

  return (
    <div className="bg-black min-h-screen text-white p-5">
      <h1 className="text-2xl mb-4">Songs</h1>

      <div className="grid grid-cols-4 gap-4">
        {songs.map((song) => (
          <SongCard key={song._id} song={song} onPlay={handlePlay} />
        ))}
      </div>
    </div>
  );
};

export default Home;
