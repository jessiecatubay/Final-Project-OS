import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import SiteHeader from "./components/site-header";

export const metadata: Metadata = {
  title: "Jessie Francis Catubay — Web Developer",
  description:
    "The portfolio of Jessie Francis Catubay, a BSIT student and web developer focused on backend development.",
};

const themeInitialization = `
  (() => {
    let savedTheme;
    try {
      savedTheme = localStorage.getItem("portfolio-theme");
    } catch (error) {
      console.warn("Unable to read the saved theme preference.", error);
    }
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.dataset.theme = savedTheme || (systemPrefersDark ? "dark" : "light");
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitialization }} />
      </head>
      <body>
        <SiteHeader />
        <main className="main-content">{children}</main>
        <footer className="site-footer">
          <div className="footer-inner">
            <Link className="footer-mark" href="/" aria-label="Jessie Francis Catubay, home">
              JC<span>.</span>
            </Link>
            <p>© {new Date().getFullYear()} Jessie Francis Catubay</p>
            <a className="footer-top" href="#top">
              Back to top <span aria-hidden="true">↑</span>
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
