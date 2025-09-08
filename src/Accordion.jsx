import React, { useState } from "react";
import { FaAngleDown } from "react-icons/fa6";
import { FaAngleUp } from "react-icons/fa6";

const Accordion = ({ item }) => {
  const [toggle, setToggle] = useState(null);
  const handleToggle = (index) => {
    setToggle(toggle === index ? null : index);
  };
  return (
    <div className="w-full max-w-2xl mx-auto mt-10 space-y-4 px-4 sm:px-6 lg:px-0">
      {item.map((items, index) => (
        <div
          key={index}
          className="border rounded-lg shadow-md overflow-hidden bg-white transition-all duration-300"
        >
          <button
            onClick={() => handleToggle(index)}
            className="w-full flex justify-between items-center px-6 py-4 bg-gray-50 hover:bg-gray-100 font-medium text-lg text-gray-800 transition-colors duration-200"
          >
            <span>{items.heading}</span>
            <span className="ml-4 text-gray-500">
              {toggle === index ? <FaAngleUp /> : <FaAngleDown />}
            </span>
          </button>
          {toggle === index && (
            <div className="px-6 py-4 text-gray-700 bg-white text-base leading-relaxed border-t">
              {items.description}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Accordion;
