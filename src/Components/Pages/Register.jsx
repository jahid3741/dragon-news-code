import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../../Provider/AuthProvider";

const Register = () => {

  const {createUser, setUser, updateUser} = useContext(AuthContext);
   const [nameError, setNameError] = useState("");

const navigate = useNavigate();

  const handleRegister = (event) => {
    event.preventDefault();

    const form = event.target;
    const name = form.name.value;
    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;
if (name.length < 5) {
      setNameError("Name must be at least 5 characters long.");
      return;
   }else {
      setNameError("");
   }
    console.log({name, photo, email, password});
      createUser(email, password)
      .then(result => {
        const User = result.user;
        // console.log(User);
        updateUser({
          displayName: name,
          photoURL: photo,
        })
        .then(() => {
          setUser({...User, displayName: name, photoURL: photo});
        });
        navigate("/");
      })
      .catch(error => {
        console.log(error);
        alert(error.message);
      })
  };  

  return (
    <div className="flex justify-center items-center min-h-screen bg-base-200">

      <form
        onSubmit={handleRegister}
        className="card bg-base-100 w-full max-w-lg shadow-xl p-10 space-y-4"
      >

        <h2 className="text-3xl font-bold text-center">
          Register your account
        </h2>

        <div className="divider"></div>

        {/* Name */}
        <div>
          <label className="font-semibold">Your Name</label>
          <input
            name="name"
            type="text"
            placeholder="Enter your name"
            className="input input-bordered w-full bg-base-200 mt-1"
            required
          />
        </div>
{
  nameError && <p className="text-red-500 text-sm">{nameError}</p>
}
        {/* Photo URL */}
        <div>
          <label className="font-semibold">Photo URL</label>
          <input
            name="photo"
            type="text"
            placeholder="Enter photo URL"
            className="input input-bordered w-full bg-base-200 mt-1"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label className="font-semibold">Email</label>
          <input
            name="email"
            type="email"
            placeholder="Enter your email address"
            className="input input-bordered w-full bg-base-200 mt-1"
            required
          />
        </div>

        {/* Password */}
        <div>
          <label className="font-semibold">Password</label>
          <input
            name="password"
            type="password"
            placeholder="Enter your password"
            className="input input-bordered w-full bg-base-200 mt-1"
            required
          />
        </div>

        {/* Terms */}
        <div className="flex items-center gap-2">
          <input type="checkbox" className="checkbox checkbox-sm" required />
          <p className="text-sm">
            Accept <span className="font-semibold">Term & Conditions</span>
          </p>
          
        </div>

        <button className="btn btn-neutral w-full">
          Register
        </button>

        <p className="text-center text-sm">
          Already have an account?{" "}
          <Link to="/auth/login" className="text-secondary font-semibold">
            Login
          </Link>
        </p>

      </form>
    </div>
  );
};

export default Register;