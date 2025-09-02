import { useState } from "react";
import {
  IoChatbubbleEllipsesOutline,
  IoCloseSharp,
  IoPeopleSharp,
  IoSettings,
} from "react-icons/io5";
import { IoMdContact } from "react-icons/io";
import avatar from "../../assets/avatar.png";
import { HiOutlineLogout } from "react-icons/hi";
import { GoSidebarCollapse } from "react-icons/go";

const SideBar = () => {
  const [show, setShow] = useState<boolean>(false);
  return (
    <div className="text-gray-900 font-nunito lg:w-1/6">
      <div className="hidden lg:block px-6">
        <div className="mt-6 flex flex-col items-center">
          <img src={avatar} className="rounded-full h-40" />
          <div className="text-lg">Arawole Mercy</div>
        </div>
        <ul className="mt-6">
          <li className="flex gap-3 items-center">
            <span>
              <IoChatbubbleEllipsesOutline />
            </span>
            <span>Chats</span>
          </li>
          <li className="flex gap-3 items-center mt-8">
            <span>
              <IoMdContact />
            </span>
            <span>Contacts</span>
          </li>
          <li className="flex gap-3 items-center mt-8">
            <span>
              <IoPeopleSharp />
            </span>
            <span>Groups</span>
          </li>
          <li className="flex gap-3 items-center mt-8">
            <span>
              <IoSettings />
            </span>
            <span>Settings</span>
          </li>
          <li className="flex gap-3 items-center mt-16 text-red-500">
            <span>
              <HiOutlineLogout />
            </span>
            <span>Log Out</span>
          </li>
        </ul>
      </div>
      {!show && (
        <div className="block lg:hidden fixed top-5 left-5">
          <GoSidebarCollapse
            className="text-2xl"
            onClick={() => setShow((prev) => !prev)}
          />
        </div>
      )}
      {show && (
        <div className="lg:hidden">
          <div className="fixed inset-0 bg-black/60 z-40"></div>
          <div className="bg-white w-3/5 sm:w-1/3 fixed left-0 top-0 h-full z-50 px-6">
            <div className="w-full flex justify-end mt-4">
              <IoCloseSharp
                className="text-2xl"
                onClick={() => setShow((prev) => !prev)}
              />
            </div>
            <div className="mt-6 flex flex-col items-center">
              <img src={avatar} className="rounded-full h-40" />
              <div className="text-lg">Arawole Mercy</div>
            </div>
            <ul className="mt-6">
              <li className="flex gap-3 items-center">
                <span>
                  <IoChatbubbleEllipsesOutline />
                </span>
                <span>Chats</span>
              </li>
              <li className="flex gap-3 items-center mt-8">
                <span>
                  <IoMdContact />
                </span>
                <span>Contacts</span>
              </li>
              <li className="flex gap-3 items-center mt-8">
                <span>
                  <IoPeopleSharp />
                </span>
                <span>Groups</span>
              </li>
              <li className="flex gap-3 items-center mt-8">
                <span>
                  <IoSettings />
                </span>
                <span>Settings</span>
              </li>
              <li className="flex gap-3 items-center mt-16 text-red-500">
                <span>
                  <HiOutlineLogout />
                </span>
                <span>Log Out</span>
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default SideBar;
