import Header from "./Header";
import { useState } from "react";

const Login = () => {
  const [isSignInForm, setIsSignInForm] = useState(true);
  const toggleSignInForm = () => {
    setIsSignInForm(!isSignInForm);
  };

  return (
    <div>
      <Header />
      <div className="absolute">
        <img
          src="https://assets.nflxext.com/ffe/siteui/vlv3/3d31dac6-aaf0-4e6e-8bd7-e16c5d9cd9a3/web/IN-en-20260119-TRIFECTA-perspective_cce70d60-69c5-428f-99cf-44c212fcec3f_large.jpg"
          alt="Netflix Logo"
        />
      </div>
      <form className="w-3/12 absolute p-12 bg-black my-36 mx-auto left-0 right-0 text-white bg-opacity-80">
        <h1 className="font-bold text-3xl py-4"> {isSignInForm ? "Sign In" : "Sign Up"}</h1>
        <input type="text" placeholder="Email" className="p-4 m-4" />

        <input type="password" placeholder="Password" className="p-4 m-4" />

        <button className="p-4 m-4 rounded-md bg-red-700">{isSignInForm ? "Sign In" : "Sign Up"}</button>
        <p className="py-4" onClick={toggleSignInForm}>New to Netflix? Sign Up now</p>
      </form>
    </div>
  );
};

export default Login;
