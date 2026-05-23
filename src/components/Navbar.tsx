import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full border-b border-[#1f2937] bg-[#0b0f1a]/90 backdrop-blur sticky top-0 z-50">
      
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        <Link
          href="/"
          className="text-2xl font-bold text-cyan-400"
        >
          TerraNova Events
        </Link>

        <div className="flex gap-6 text-gray-300 font-medium">
          
          <Link
            href="/"
            className="hover:text-cyan-400 transition"
          >
            Home
          </Link>

          <Link
            href="/apply"
            className="hover:text-cyan-400 transition"
          >
            Apply
          </Link>

          <Link
            href="/info"
            className="hover:text-cyan-400 transition"
          >
            Info
          </Link>

          <Link
            href="/status"
            className="hover:text-cyan-400 transition"
          >
            Status
          </Link>

        </div>

      </div>

    </nav>
  );
}