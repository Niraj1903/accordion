import "./App.css";
import Accordion from "./Accordion";

function App() {
  const topics = [
    {
      heading: "🚀 Blast Off with JavaScript!",
      description:
        "Start your coding adventure by mastering variables, loops, and functions — the building blocks of the web!",
    },
    {
      heading: "⚛️ Meet React: The UI Magician",
      description:
        "Dive into the world of components, props, and state — and build interfaces that wow users effortlessly.",
    },
    {
      heading: "🛠️ Build the Backend with Node.js",
      description:
        "Go behind the scenes of the web and learn how servers, APIs, and databases come together in Node.js.",
    },
    {
      heading: "🌐 Full-Stack Fusion",
      description:
        "Combine your frontend and backend skills to create full-powered web apps that do it all — like a coding superhero!",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 px-4 py-10">
      <div className="max-w-3xl mx-auto text-center mb-10">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-4">
          📚 Accordion
        </h1>
        <p className="text-gray-600 text-lg">
          Click on a topic to expand and learn more.
        </p>
      </div>
      <Accordion item={topics} />
    </div>
  );
}

export default App;
