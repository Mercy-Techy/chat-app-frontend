import { useState } from "react";
import { PiEyeSlashFill } from "react-icons/pi";
import { IoEyeSharp } from "react-icons/io5";

const PasswordInput = ({
  name,
  placeholder,
}: {
  name?: string;
  placeholder?: string;
}) => {
  const [show, setShow] = useState(false);
  return (
    <div className="flex gap-2 justify-between items-center p-4 rounded-md mt-1 w-full bg-gray-50">
      <input
        type={show ? "text" : "password"}
        name={name || "password"}
        className="outline-0 w-full"
        placeholder={placeholder || "Password"}
      />
      {show && <PiEyeSlashFill onClick={() => setShow((prev) => !prev)} />}
      {!show && <IoEyeSharp onClick={() => setShow((prev) => !prev)} />}
    </div>
  );
};

export default PasswordInput;
