"use client";
import Link from "next/link";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi"; // Icons for menu

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-zinc-800 text-white">
      <div className="max-w-screen-xl  flex items-center justify-start p-4">
        <Link href="/">
          <img
            src="/logo-nobg.png"
            alt="Aniflix Logo"
            className="h-14 w-auto"
          />
        </Link>

        <ul className="hidden md:flex flex-row gap-6 items-center text-lg font-medium">
          <li>
            <Link
              href="/popular-anime"
              className="hover:text-blue-400 transition-colors"
            >
              Populer Anime
            </Link>
          </li>
          <li>
            <Link
              href="/genre"
              className="hover:text-blue-400 transition-colors"
            >
              Genre
            </Link>
          </li>
          <li>
            <Link
              href="/favorite"
              className="hover:text-blue-400 transition-colors"
            >
              Favorite
            </Link>
          </li>
        </ul>

        <button
          onClick={toggleMenu}
          className="md:hidden text-white text-3xl focus:outline-none"
        >
          {isOpen ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {isOpen && (
        <ul className="md:hidden flex flex-col gap-4 px-4 pb-4 text-lg font-medium">
          <li>
            <Link
              href="/popular-anime"
              className="block hover:text-blue-400 transition-colors"
              onClick={toggleMenu}
            >
              Populer Anime
            </Link>
          </li>
          <li>
            <Link
              href="/genre"
              className="block hover:text-blue-400 transition-colors"
              onClick={toggleMenu}
            >
              Genre
            </Link>
          </li>
          <li>
            <Link
              href="/favorite"
              className="block hover:text-blue-400 transition-colors"
              onClick={toggleMenu}
            >
              Favorite
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
}
