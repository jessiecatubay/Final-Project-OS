"use client";

import Link from "next/link";
import { useState } from "react";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = ["Home", "About", "Projects", "Scheduling", "Contact"];

  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 font-sans min-h-screen flex flex-col">

        {/* NAVBAR */}
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <div className="max-w-6xl mx-auto flex items-center justify-between p-4">

            {/* LOGO */}
            <div className="flex space-x-3 items-center">
              <img
                src="/my-profile.jpg"
                alt="Logo"
                className="w-10 h-10 rounded-full shadow-sm border"
              />
              <div>
                <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Jessie Catubay
                </span>
                <p className="text-sm text-gray-500">BSIT Student</p>
              </div>
            </div>

            {/* DESKTOP NAV */}
            <ul className="hidden md:flex space-x-8 font-medium">
              {navItems.map((item) => (
                <li key={item}>
                  <Link
                    href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                    className="relative group"
                  >
                    <span className="hover:text-indigo-600 transition">
                      {item}
                    </span>
                    <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
                  </Link>
                </li>
              ))}
            </ul>

            {/* MOBILE HAMBURGER */}
            <button
              className="md:hidden flex flex-col space-y-1"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span
                className={`block w-6 h-0.5 bg-gray-900 transition-all ${mobileMenuOpen ? "rotate-45 translate-y-1.5" : ""}`}
              ></span>
              <span
                className={`block w-6 h-0.5 bg-gray-900 transition-all ${mobileMenuOpen ? "opacity-0" : ""}`}
              ></span>
              <span
                className={`block w-6 h-0.5 bg-gray-900 transition-all ${mobileMenuOpen ? "-rotate-45 -translate-y-1.5" : ""}`}
              ></span>
            </button>
          </div>

          {/* MOBILE MENU */}
          {mobileMenuOpen && (
            <div className="md:hidden bg-white border-t border-gray-200">
              <ul className="flex flex-col space-y-3 p-4 font-medium">
                {navItems.map((item) => (
                  <li key={item}>
                    <Link
                      href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                      className="block py-2 px-3 hover:bg-indigo-50 rounded transition"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </nav>

        {/* MAIN CONTENT */}
        <main className="flex-grow max-w-6xl mx-auto w-full px-4 md:px-6 py-10">
          {children}
        </main>

        {/* FOOTER */}
        <footer className="bg-gray-900 text-white py-8 mt-16">
          <div className="max-w-6xl mx-auto flex flex-col items-center space-y-4">
            <span className="text-sm text-gray-400 text-center">
              &copy; {new Date().getFullYear()} Jessie Francis Catubay. All
              rights reserved.
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
