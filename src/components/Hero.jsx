import { TypeAnimation } from "react-type-animation";

export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center px-4 relative overflow-hidden">

      {/* Glow background */}
      <div className="absolute w-[500px] h-[500px] bg-blue-500 opacity-20 blur-3xl rounded-full top-20"></div>

      <div className="bg-gray-900 border border-gray-700 rounded-xl p-8 shadow-2xl">

        <p className="text-green-400 text-left">
          &gt; Hello World, I'm
        </p>

        <h1 className="text-5xl md:text-6xl font-bold mt-2 text-white">
          Achintya Misra
        </h1>

        <TypeAnimation
          sequence={[
            "AI/ML Engineer",
            2000,
            "Backend Developer",
            2000,
            "Golang Developer",
            2000,
          ]}
          wrapper="span"
          speed={50}
          repeat={Infinity}
          className="text-blue-400 text-xl mt-4 block"
        />

        <p className="mt-4 text-gray-400 max-w-lg">
          Building intelligent systems using AI/ML and scalable backend technologies.
        </p>

        <div className="mt-6 flex gap-4 justify-center">
          <a
            href="#projects"
            className="bg-blue-500 hover:bg-blue-600 px-6 py-2 rounded-lg transition"
          >
            View Projects
          </a>

          <a
            href="https://github.com/Achin555"
            target="_blank"
            className="border border-gray-600 px-6 py-2 rounded-lg hover:bg-gray-800 transition"
          >
            GitHub
          </a>
        </div>

      </div>
    </section>
  );
}