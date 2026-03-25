import React from "react";
import { useForm } from "react-hook-form";
import API from "../services/api";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginSuccess } from "../redux/features/authSlice";

const Login = () => {
  const { register, handleSubmit } = useForm();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const res = await API.post("/auth/login", data);
      dispatch(loginSuccess(res.data.user));
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/");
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
        <h2 className="text-xl mb-4">Login</h2>
        <input
          {...register("email")}
          type="text"
          placeholder="Email"
          className="w-full p-2 mb-3 bg-gray-800"
        />
        <input
          {...register("password")}
          type="password"
          placeholder="Password"
          className="w-full p-2 mb-3 bg-gray-800"
        />
        <button className="w-full p-2 rounded bg-green-500">Login</button>
        <a className="text-xl m-4" href="/register">
          New User? Register here
        </a>
      </form>
    </div>
  );
};

export default Login;
