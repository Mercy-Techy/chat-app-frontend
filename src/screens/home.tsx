import { Link } from "react-router";
import Logo from "../components/app/logo";
import NavBar from "../components/app/navbar";

const Home = () => {
  return (
    <div
      className="relative px-4 sm:px-10 w-full h-screen text-white bg-center bg-no-repeat bg-cover py-10"
      style={{ backgroundImage: "url('/bgimg.png')" }}
    >
      <div className="absolute inset-0 bg-black/60 z-0"></div>

      <div className="relative z-10 h-full flex flex-col justify-between ">
        <NavBar />
        <div className="flex items-center flex-col">
          <div className="w-full lg:w-1/2 text-center font-bold text-2xl sm:text-3xl">
            <Logo /> makes communication effortless by bringing your
            conversations together in one simple, secure space. Whether you’re
            connecting with friends, family, or colleagues, we make it easy to
            stay in touch—anytime, anywhere.
          </div>
          <button className="bg-blue-700 w-2/5 md:w-1/5 py-2 sm:py-4 rounded-4xl mt-6">
            <Link to="/signup"> Get Started</Link>
          </button>
        </div>
        <div></div>
      </div>
    </div>
  );
};

export default Home;
