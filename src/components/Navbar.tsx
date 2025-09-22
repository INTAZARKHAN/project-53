"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 shadow-md border-b border-blue-400">
      <h1 className="text-2xl font-bold text-blue-600 hover:scale-105 transition">
        Intazar Khan
      </h1>
      <div className="flex gap-6">
        {["Home", "About", "Services", "Portfolio", "Contact"].map((item) => (
          <Link
            key={item}
            href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
            className="px-3 py-1 border border-blue-400 rounded-lg text-blue-600 hover:bg-blue-100 transition"
          >
            {item}
          </Link>
        ))}
      </div>
    </nav>
  );
}
