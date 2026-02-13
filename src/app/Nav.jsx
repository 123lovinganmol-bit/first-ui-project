import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaBars } from "react-icons/fa";

let values = [
  { id: 1, path: "/", element: "Home" },
  { id: 2, path: "/about", element: "About" },
  { id: 3, path: "/services", element: "Services" },
  { id: 4, path: "/contact", element: "Contact" },
];

function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="">
      <div className="flex justify-between items-center px-6 h-20 shadow-md">
        <h1 className="text-2xl font-bold text-gray-600">
          Dr. Gaurav Jadon
        </h1>

        <div className="hidden md:flex gap-6">
          {values.map((elem) => (
            <NavLink className={({ isActive }) => isActive ? "bg-gray-400 p-1 rounded-2xl" : ""} key={elem.id} to={elem.path}>
              {elem.element}
            </NavLink>
          ))}
        </div>

        <button
          className="md:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          <FaBars />
        </button>
      </div>

      <div
        className={`fixed z-10 top-20 right-0 h-70 w-40 mr-1 rounded-2xl bg-blue-400 transform transition-transform duration-300 
        ${isOpen ? "translate-x-4" : "translate-x-full"} md:hidden`}
      >
        <div className="flex flex-col gap-6 p-10 items-center text-white text-lg">
          {values.map((elem) => (
            <NavLink className={({ isActive }) => isActive ? "bg-gray-400 p-1 rounded-2xl w-full flex justify-center text-black" : ""}
              key={elem.id}
              to={elem.path}
              onClick={() => setIsOpen(false)}
            >
              {elem.element}
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Nav;
