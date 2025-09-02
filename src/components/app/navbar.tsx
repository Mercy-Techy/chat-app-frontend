import { Link } from "react-router";
import Logo from "../app/logo";
import { CgMenuRight } from "react-icons/cg";
import { useState } from "react";
import { IoCloseSharp } from "react-icons/io5";

const NavBar = () => {
  const [show, setShow] = useState<boolean>(false);
  return (
    <div className="flex w-full justify-between items-center bg-transparent">
      <Logo />
      <div className="hidden sm:flex gap-4 items-center font-bold">
        <button>
          <Link to="/signup">Sign up</Link>
        </button>
        <button>
          <Link to="/login">Log in</Link>
        </button>
      </div>
      {!show && (
        <div className="block sm:hidden">
          <CgMenuRight onClick={() => setShow((prev) => !prev)} />
        </div>
      )}
      {show && (
        <div className="sm:hidden">
          <div className="fixed inset-0 bg-black/60 z-40"></div>
          <div className="text-black bg-white w-1/2 fixed right-0 top-0 h-full z-50 px-6 font-semibold text-lg">
            <div className="w-full flex justify-end mt-4">
              <IoCloseSharp
                className="text-2xl"
                onClick={() => setShow((prev) => !prev)}
              />
            </div>
            <div>
              <Link to="/signup">Sign up</Link>
            </div>
            <div className="mt-2">
              <Link to="/login">Log in</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NavBar;
