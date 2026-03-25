import React from "react";
import { useForm } from "react-hook-form";
import API from "../services/api";
import { useSelector } from "react-redux";

const Upload = () => {
  const { register, handleSubmit } = useForm();

  const user = useSelector((state) => state.auth.user);

  if (user.role !== "artist") {
    return <p>Access Denied</p>;
  }

  const onSubmit = async (data) => {
    console.log("FORM DATA:", data);
    console.log("FILE:", data.file);

    const formData = new FormData();

    if (!data.file || data.file.length === 0) {
      alert("Please select a file");
      return;
    }

    formData.append("music", data.file[0]);
    formData.append("title", data.title);

    try {
      await API.post("/music/upload", formData);
      alert("Uploaded!");
    } catch (err) {
      console.log("UPLOAD ERROR:", err);
    }
  };
  return (
    <div className="bg-black text-white min-h-screen p-5">
      <h1 className="text-xl mb-4">Upload Music</h1>
      <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
        <input type="text" {...register("title")} placeholder="Title" />
        <input type="file" {...register("file", { required: true })} />
        <button className="bg-green-500 px-4 py-2 mt-3">Upload</button>
      </form>
    </div>
  );
};

export default Upload;
