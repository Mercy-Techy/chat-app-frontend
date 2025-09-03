import { RiArrowDropDownLine } from "react-icons/ri";
import { FaPlus } from "react-icons/fa6";
import { IoIosSearch } from "react-icons/io";
import avatar from "../assets/avatar.png";
import { CgAttachment } from "react-icons/cg";
import { IoSendSharp } from "react-icons/io5";

const names = [
  "John doe",
  "Lucy Joy",
  "Arawole Mercy",
  "Iyannu Wonder",
  "Blessing Chisom",
  "Yemi client",
];

const Chats = () => {
  return (
    <div className="flex gap-10 text-gray-900 h-full">
      <div className="w-full h-full">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-3xl font-semibold">Chats</div>
            <div className="text-sm mt-1 flex items-center text-gray-700">
              <span>Recent Chats</span>{" "}
              <span>
                <RiArrowDropDownLine className="text-xl font-light" />
              </span>
            </div>
          </div>
          <button className="bg-blue-400 px-8 py-3 rounded text-white text-sm flex gap-2 items-center">
            <FaPlus />
            <span>Add New Chat</span>
          </button>
        </div>
        <div className="mt-4 rounded-sm shadow-sm bg-white w-full gap-1 flex py-4 px-6 items-center">
          <IoIosSearch className="text-md text-gray-700" />
          <input
            type="text"
            placeholder="Search"
            className="placeholder:text-gray-700 w-full outline-none placeholder:text-sm"
          />
        </div>
        <div className="max-h-4/5 overflow-auto mt-4 custom-scroll">
          {names.map((name, index) => (
            <div className="mt-4 rounded-sm shadow-sm bg-white w-full py-4 px-6">
              <div className="flex justify-between items-center text-sm">
                <div className="flex gap-2 items-center">
                  <img
                    src={avatar}
                    alt="image"
                    className="h-12 w-12 rounded-full"
                  />
                  <div className="flex flex-col">
                    <span className="font-bold capitalize">{name}</span>
                    <span className=" text-xs  text-blue-400 font-semibold">
                      {index % 2 === 0
                        ? "...typing"
                        : "last online 5 hours ago"}
                    </span>
                  </div>
                </div>
                <p>1 minute ago</p>
              </div>
              <div className="flex justify-between items-center text-sm mt-2">
                <p className="w-5/6">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Dicta, autem odit, eius vero laborum nam ipsa, sit quidem
                  doloremque magnam magni! Expedita repellat accusantium dolor
                  autem soluta! Perspiciatis, eos ut!
                </p>
                <button className="bg-red-600 text-white w-5 h-5 rounded-full text-[10px]">
                  2
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white w-full shadow-lg h-[561px] relative">
        <div className="flex justify-between items-center text-sm px-6 py-3 bg-gray-50 border-b border-gray-200">
          <div className="flex gap-2 items-center">
            <img src={avatar} alt="image" className="h-12 w-12 rounded-full" />
            <div className="flex flex-col">
              <span className="font-bold capitalize">John doe</span>
              <span className=" text-xs text-blue-400 font-semibold">
                last online 5 hours ago
              </span>
            </div>
          </div>
          <p>1 minute ago</p>
        </div>
        <div className="px-6">
          <p className="mt-4 bg-blue-400 text-sm text-white max-w-4/5 rounded-b-md rounded-tr-md px-6 py-3">
            <span>Hi, my name is mercy</span>
            <span className="text-[9px] block text-right">4:02 PM</span>
          </p>
          <div className="flex justify-end">
            <p className="mt-4 text-sm text-gray-900 border border-gray-300 max-w-4/5 rounded-t-md rounded-bl-md px-6 py-3 text-right">
              <span>Hi, my name is mercy</span>
              <span className="text-[9px] block text-right">4:02 PM</span>
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 py-4 w-full flex items-center text-sm px-6 border-t border-gray-200 gap-2">
          <button className="bg-blue-400 p-2 rounded-full text-white ">
            <CgAttachment />
          </button>
          <input
            type="text"
            placeholder="Type a message here"
            className="w-full outline-none py-1"
          />
          <button className="bg-blue-400 p-2 rounded-full text-white ">
            <IoSendSharp />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chats;
