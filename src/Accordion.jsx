import React, { useState } from "react";
import { FaAngleDown } from "react-icons/fa6";
import { FaAngleUp } from "react-icons/fa6";

const Accordion = ({ item }) => {
  const [toggle, setToggle] = useState(null);
  const handleToggle = (index) => {
    setToggle(toggle == index ? null : index);
  };
  return (
    <div className="w-full max-w-xl mx-auto mt-8 space-y-4">
      {item.map((items, index) => (
        <div
          key={index}
          className="border rounded-md shadow-sm overflow-hidden bg-white"
        >
          <button
            onClick={() => handleToggle(index)}
            className="px-4 py-3 bg-gray-100 font-semibold text-gray-800"
          >
            {items.title}
            {toggle === index ? <FaAngleUp /> : <FaAngleDown />}
          </button>
          {toggle === index && (
            <div className="px-4 py-3 text-gray-700">{items.content}</div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Accordion;
