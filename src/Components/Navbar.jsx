import React, { useContext } from "react";
import { NavLink } from "react-router";
import userIcon from "../assets/user.png";
import { Link } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";


const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);
  const handlelogout = () => {
    console.log("Logout");
    logOut().
      then(() => {
        alert("Logout successful");
      })
      .catch(error => {
        console.log(error);
      })
    

  };
  return (
    <div className="flex justify-between items-center">
      {" "}
      <div className="">{user && user.email}</div>
      <div className="nav flex gap-5 text-accent">
        <NavLink to="/">Home</NavLink> <NavLink to="/about">About</NavLink>
        <NavLink to="/career">Career</NavLink>
      </div>
      <div className="login-btn flex gap-3">
        <img className="w-12 rounded-full" src={`${user? user.photoURL: userIcon}`} alt="User" />
        {user ? (
          <button onClick={handlelogout} className="btn btn-primary px-10">Logout</button>
        ) : (
          <Link className="btn btn-primary px-10" to="/auth/login">
            Login
          </Link>
        )}
      </div>
    </div>
  );
};
export default Navbar;
