import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Jessie Francis Catubay Portfolio",
  description: "Portfolio website of Jessie Francis Catubay",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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

            {/* NAV LINKS */}
            <ul className="hidden md:flex space-x-8 font-medium">
              {["Home", "About", "Projects", "Scheduling", "Contact"].map(
                (item) => (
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
                )
              )}
            </ul>
          </div>
        </nav>

        {/* MOBILE NAV (OPTIONAL LATER) */}
        {/* TODO: If you want a hamburger menu, I can add it. */}

        {/* MAIN CONTENT */}
        <main className="flex-grow max-w-6xl mx-auto w-full px-6 py-10">
          {children}
        </main>

        {/* FOOTER */}
        <footer className="bg-gray-900 text-white py-8 mt-16">
          <div className="max-w-6xl mx-auto flex flex-col items-center space-y-4">
            {/* COPYRIGHT */}
            <span className="text-sm text-gray-400">
              &copy; {new Date().getFullYear()} Jessie Francis Catubay. All
              rights reserved.
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
