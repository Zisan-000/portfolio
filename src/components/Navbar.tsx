"use client";

import { useState } from "react";
import { Link, Button } from "@heroui/react";
import { FaLaptopCode } from "react-icons/fa";

export default function PortfolioNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { name: "Home", href: "/" },
    { name: "About Me", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="sticky top-4 z-50 mx-auto w-[95%] max-w-4xl rounded-3xl border border-[#CFEBFF] bg-blue-200/10 backdrop-blur-lg shadow-sm">
      <header className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Left: Mobile Toggle & Logo */}
        <div className="flex items-center gap-4">
          <button
            className="md:hidden p-2 rounded-md text-slate-800 hover:bg-[#CFEBFF] transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className="sr-only">Menu</span>
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>

          <div className="flex items-center group cursor-pointer">
            <div className="bg-[#CFEBFF] p-2 rounded-lg mr-2 transition-transform group-hover:scale-105">
              <FaLaptopCode className="text-slate-800 text-xl" />
            </div>
            <p className="font-bold text-slate-800 text-xl tracking-wide ">
              Zisan
              <span className="text-slate-800  rounded text-sm font-black">
                .dev
              </span>
            </p>
          </div>
        </div>

        {/* Right: Desktop Menu & Button */}
        <div className="hidden items-center gap-2 md:flex">
          <ul className="flex items-center gap-1 mr-4">
            {menuItems.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className="text-slate-700 hover:bg-[#CFEBFF] hover:text-slate-900 px-4 py-2 rounded-full font-medium transition-all"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="#contact">
            <Button
              className="bg-[#CFEBFF] text-slate-800 font-bold hover:brightness-95 transition-all px-6"
              onClick={() => setIsMenuOpen(false)}
            >
              Hire Me
            </Button>
          </Link>
        </div>
      </header>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="border-t border-[#CFEBFF] bg-[#FFFCE1] md:hidden shadow-lg shadow-black/5">
          <ul className="flex flex-col gap-2 p-4">
            {menuItems.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className="block py-3 px-4 rounded-md text-slate-800 hover:bg-[#CFEBFF] font-medium w-full transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              </li>
            ))}
            <li className="mt-2">
              <Link href="#contact">
                <Button
                  className="w-full bg-[#CFEBFF] text-slate-800 font-bold hover:brightness-95 transition-all"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Hire Me
                </Button>
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
