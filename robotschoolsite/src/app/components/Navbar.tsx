"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react"; // lightweight icons

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/70 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        {/* Logo / Brand */}
        <Link href="/" className="text-2xl font-extrabold text-blue-600 tracking-tight">
          School<span className="text-green-500">To</span>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center space-x-8 font-medium">
          <li>
            <Link href="#courses" className="hover:text-blue-600 transition">
              Courses
            </Link>
          </li>
          <li>
            <Link href="#about" className="hover:text-blue-600 transition">
              About
            </Link>
          </li>
          <li>
            <Link
              href="DemoForm"
              className="bg-green-500 text-white px-5 py-2 rounded-full shadow-md hover:bg-green-600 transition"
            >
              Book Demo
            </Link>
          </li>
        </ul>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-800 focus:outline-none"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <ul className="flex flex-col items-center gap-4 py-4 font-medium text-gray-700">
            <li>
              <Link href="#robotics" onClick={() => setIsOpen(false)}>
                Robotics
              </Link>
            </li>
            <li>
              <Link href="#about" onClick={() => setIsOpen(false)}>
                About
              </Link>
            </li>
            <li>
              <Link
                href="#book-demo"
                onClick={() => setIsOpen(false)}
                className="bg-green-500 text-white px-5 py-2 rounded-full shadow-md hover:bg-green-600 transition"
              >
                Book Demo
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
