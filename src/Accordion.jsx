import React from "react";

const Accordion = ({ item }) => {
  return (
    <div className="w-full max-w-xl mx-auto mt-8 space-y-4">
      {item.map((items, index) => (
        <div
          key={index}
          className="border rounded-md shadow-sm overflow-hidden bg-white"
        >
          <div className="px-4 py-3 bg-gray-100 font-semibold text-gray-800">
            {items.title}
          </div>
          <div className="px-4 py-3 text-gray-700">{items.content}</div>
        </div>
      ))}
    </div>
  );
};

export default Accordion;
