import "./App.css";
import Accordion from "./Accordion";

function App() {
  const items = [
    {
      title: "JavaScript Basics",
      content: "Learn variables, functions, and loops in JavaScript.",
    },
    {
      title: "React.js Overview",
      content: "Understand components, state, and props in React.",
    },
    {
      title: "Node.js",
      content: "Basics of server-side development with Node.js.",
    },
    {
      title: "Full-Stack Development",
      content: "Build full-stack apps with React and Node.js.",
    },
  ];
  return (
    <>
      <h1 className="flex justify-center mt-2 ml-2 font-extrabold text-red-700">
        Accordian
      </h1>
      <Accordion item={items} />
    </>
  );
}

export default App;
