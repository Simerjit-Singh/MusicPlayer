import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import { logout } from "../redux/features/authSlice";

const Navbar = () => {
  const user = useSelector((state) => state.auth.user);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await API.post("/auth/logout"); // backend clears cookie
      localStorage.removeItem("user"); // clear frontend
      dispatch(logout()); // redux reset
      navigate("/login"); // redirect
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="bg-gray-900 text-white p-4 flex justify-between">
      {/* Left side */}
      <div className="flex gap-4">
        <Link to="/">Home</Link>
        <Link to="/albums">Albums</Link>

        {user?.role === "artist" && <Link to="/upload">Upload</Link>}
      </div>

      {/* Right side */}
      <div>
        {user ? (
          <button className="cursor-pointer" onClick={handleLogout}>
            Logout
          </button>
        ) : (
          <></>
        )}
      </div>
    </div>
  );
};

export default Navbar;
