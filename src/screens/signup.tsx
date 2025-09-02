import { Link, useNavigate } from "react-router";
import PasswordInput from "../components/ui/passwordInput";

const SignUp = () => {
  const navigate = useNavigate();
  return (
    <div className="flex items-center w-full h-screen">
      <div className="hidden sm:block w-1/2 h-full">
        <img src="/bgimg.png" alt="" className="h-full w-full" />
      </div>
      <div className="w-full sm:w-1/2 h-full px-10">
        <h1 className="font-bold text-4xl mb-8 text-center mt-12 text-blue-700">
          Sign Up
        </h1>
        <div>
          <input
            type="text"
            name="firstname"
            className="block p-4 rounded-md mt-1 w-full bg-gray-50 outline-0"
            placeholder="First name"
          />
        </div>
        <div className="mt-8">
          <input
            type="text"
            name="lastname"
            className="block p-4 rounded-md mt-1 w-full bg-gray-50 outline-0"
            placeholder="Last name"
          />
        </div>
        <div className="mt-8">
          <input
            type="email"
            name="email"
            className="block p-4 rounded-md mt-1 w-full bg-gray-50 outline-0"
            placeholder="Email"
          />
        </div>
        <div className="mt-8">
          <PasswordInput placeholder="Secret" name="secret" />
        </div>
        <div className="mt-8">
          <PasswordInput />
        </div>
        <div className="flex justify-center mt-8">
          <button
            onClick={() => navigate("/login")}
            className="bg-blue-700 w-1/3 py-2 sm:py-3 rounded-xl text-white"
          >
            Sign Up
          </button>
        </div>
        <div className="text-sm w-full text-center mt-2">
          Already have an account?{" "}
          <span className="text-blue-700 underline">
            <Link to="/login">log in</Link>
          </span>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
