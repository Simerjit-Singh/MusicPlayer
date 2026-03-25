import React from "react";
import { useForm } from "react-hook-form";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await API.post("/auth/register", data);
      alert("Registered Successfully");
      navigate("/login");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="h-screen flex justify-center items-center bg-black text-white">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-gray-900  p-6 rounded-lg w-80"
      >
        <h2 className="text-xl mb-4">Register</h2>
        <input
          {...register("username")}
          type="text"
          placeholder="Username"
          className="w-full p-2 mb-3 select-none bg-gray-800"
        />
        <input
          {...register("email")}
          type="text"
          placeholder="Email"
          className="w-full p-2 mb-3 select-none bg-gray-800"
        />
        <input
          {...register("password")}
          type="password"
          placeholder="Password"
          className="w-full p-2 mb-3 select-none bg-gray-800"
        />

        <select
          {...register("role")}
          className="w-full p-2 mb-3 select-none bg-gray-800"
        >
          <option value="user">User</option>
          <option value="artist">Artist</option>
        </select>
        <button className="w-full p-2 rounded cursor-pointer  bg-green-500">
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;
