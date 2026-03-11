import React, { use, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../Provider/AuthProvider";

const Login = () => {
 
  const [error, setError] = useState("");
  const  { signIn } = use(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const handlelogin = (event) => {
    event.preventDefault();
    const form = event.target;
    const email = form.email.value;
    const password = form.password.value;
   

    signIn(email, password)
    .then(result => {
      const loggedUser = result.user;
      console.log(loggedUser);
      navigate(location.state || "/");
    })
    .catch(error => {
      const errorCode = error.code;
      const errorMessage = error.message;
      console.log(errorCode, errorMessage);
      alert(errorCode + ": " + errorMessage);
      setError(errorCode + ": " + errorMessage);
    })
  }
  return (
    <div className="flex justify-center items-center min-h-screen bg-base-200">

      <div className="card bg-base-100 w-full max-w-lg shadow-xl p-10">

        {/* Title */}
        <h2 className="text-3xl font-bold text-center mb-6">
          Login your account
        </h2>

        <div className="divider"></div>

        <form onSubmit={handlelogin} className="space-y-4">

          {/* Email */}
          <div>
            <label className="font-semibold">Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="input input-bordered w-full bg-base-200 mt-1"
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
            />
          </div>

          {/* Forgot password */}
          <div className="text-right">
            <a className="text-sm link link-hover">Forgot password?</a>
          </div>
{
  error && <p className="text-red-500 text-sm">{error}</p>
}
          {/* Login Button */}
          <button type="submit" className="btn btn-neutral w-full mt-2">
            Login
          </button>

          {/* Register Link */}
          <p className="text-center text-sm">
            Don't Have An Account?{" "}
            <Link
              to="/auth/register"
              className="text-secondary font-semibold"
            >
              Register
            </Link>
          </p>

        </form>

      </div>

    </div>
  );
};

export default Login;