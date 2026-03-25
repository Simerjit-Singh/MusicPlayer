import React, { useEffect, useState } from "react";
import API from "../services/api";

const Albums = () => {
  const [albums, setAlbums] = useState([]);

  useEffect(() => {
    const fetchAlbums = async () => {
      try {
        const res = await API.get("/music/albums");
        setAlbums(res.data.albums);
      } catch (err) {
        console.log(err);
      }
    };
    fetchAlbums();
  }, []);

  return (
    <div className="bg-black text-white min-h-screen p-5">
      <h1 className="text-2xl mb-4">Albums</h1>
      <div>
        {albums.map((album) => (
          <div key={album._id} className="mb-2">
            {album.title}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Albums;
