import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

const Album = () => {
  const { albumId } = useParams();
  const [album, setAlbum] = useState(null);

  useEffect(() => {
    const fetchAlbum = async () => {
      const res = await API.get(`/music/albums/${albumId}`);
      setAlbum(res.data.album);
    };

    fetchAlbum();
  }, []);

  if (!album) return <p>Loading...</p>;

  return (
    <div className="bg-black text-white min-h-screen p-5">
      <h1 className="text-2xl">{album.title}</h1>

      {album.musics.map((song) => (
        <div key={song._id}>{song.title}</div>
      ))}
    </div>
  );
};

export default Album;
