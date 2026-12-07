
"use client";

import Link from "next/link";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className=" bg-slate-100 shadow-xl">
      <div className="mx-auto flex w-11/12 items-center justify-between px-4 py-4">
        <Link href="/" className="text-2xl font-bold text-gray-900">
          E-Commerce
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-gray-700 hover:text-blue-600">
            Home
          </Link>
          <Link href="/products" className="text-gray-700 hover:text-blue-600">
            Products
          </Link>
        </div>

        <button
          type="button"
          className="hidden rounded-lg bg-blue-600 px-5 py-2 text-white md:block"
        >
          Login
        </button>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-xl text-gray-700 md:hidden"
          aria-label="Toggle menu"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {isOpen && (
        <div className="flex flex-col gap-4 border-t px-4 py-4 md:hidden">
          <Link href="/" onClick={() => setIsOpen(false)}>
            Home
          </Link>
          <Link href="/products" onClick={() => setIsOpen(false)}>
            Products
          </Link>
          <button
            type="button"
            className="w-fit rounded-lg bg-blue-600 px-5 py-2 text-white"
          >
            Login
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
