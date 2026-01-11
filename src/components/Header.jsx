import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="flex justify-between items-center px-10 py-4 border-b">
      <h1 className="text-xl font-bold">Ryze</h1>

      <nav className="flex gap-6 items-center">
        <Link to="/" className="text-gray-700 hover:text-black">
          Home
        </Link>
        <Link to="/features" className="text-gray-700 hover:text-black">
          Features
        </Link>
        <Link to="/pricing" className="text-gray-700 hover:text-black">
          Pricing
        </Link>

        <Link to="/demo"className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition">
       Book a Demo
       </Link>
      </nav>
    </header>
  );
}

export default Header;
  