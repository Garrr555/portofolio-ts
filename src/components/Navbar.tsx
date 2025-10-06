"use client";

import links from "@/data/links";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const navLinks = links;
  const pathname = usePathname();

  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full z-50 transition-all duration-300 ease-in-out">
      <div className="flex justify-between items-center px-[8%] lg:*:px-[16%] py-6">
        <Link
          href={"/"}
          className="text-5xl font-bold font-unbounded text-white logo"
        >
          Te
          <span className="text-[var(--primary-color)] font-unbounded">
            Gar.
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:flex nav-menu items-center space-x-5">
            {navLinks.map((link, i) => (
              <Link
                key={i}
                href={link.path}
                className={`
                    ${
                      pathname === link.path
                        ? "active-links text-[--primary-color]"
                        : ""
                    } text-base font-bold transition-all text-white relative p-2 rounded hover:text-[--primary-color]`}
              >
                <div className="flex items-center gap-1">
                  {link.name}
                  <link.logo />
                </div>
              </Link>
            ))}
          </div>
          <Link
            href={"/contact"}
            className="flex items-center gap-1 bg-[var(--primary-color)] px-5 py-2 text-base text-white font-semibold cursor-pointer rounded-full transition-all duration-300 hover:bg-transparent shadow-md hover:shadow-[0px_2px_5px_var(--primary-color)]"
          >
            <span>Hire</span>
            <span>Us</span>
          </Link>
        </div>

        {/* Mobile menu Button */}
        <button
          className="lg:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          <i className="ri-menu-2-fill text-white"></i>
        </button>
      </div>

      {/* Sidemenu */}
      <div
        className={`${
          isOpen ? "max-h-96 py-5 opacity-100" : "max-h-0 py-0 opacity-0"
        } lg:hidden bg-[#1c1b21] text-white border-y border-[--primary-color] px-[8%] overflow-hidden transition-all duration-500 ease-in-out`}
      >
        <ul className="space-y-4 menu">
          {navLinks.map((link, i) => (
            <li key={i}>
              <Link
                href={link.path}
                className="block text-base relative"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
