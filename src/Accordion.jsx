import React from "react";

const Accordion = ({ item }) => {
  return (
    <>
      {item.map((items, index) => {
        return <div key={index}>{items.title}</div>;
      })}
    </>
  );
};

export default Accordion;
