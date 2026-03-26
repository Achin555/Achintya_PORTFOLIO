export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-black/60 backdrop-blur-md px-8 py-4 flex justify-between items-center z-50 border-b border-gray-800">
      
      <h1 className="font-bold text-blue-400 text-lg">
        &lt;Achintya /&gt;
      </h1>

      <div className="space-x-8 text-gray-300">
        <a href="#projects" className="hover:text-blue-400 transition">Projects</a>
        <a href="#experience" className="hover:text-blue-400 transition">Experience</a>
        <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
      </div>
    </nav>
  );
}