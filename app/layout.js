// app/layout.js
import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Learning Dashboard",
  description: "Small Next.js project I built while learning the App Router.",
};

export default function RootLayout({ children }) {
  // This layout wraps around every page in the app.
  // "children" will be whatever page I'm currently viewing.
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-50">
        <div className="max-w-4xl mx-auto px-4 py-6">
          {/* Top header and navigation I want to share across all pages */}
          <header className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
            <div>
              <h1 className="text-2xl font-semibold">Learning Dashboard</h1>
              <p className="text-sm text-slate-400">
                Small project I built while going through the React and Next.js
                App Router docs.
              </p>
            </div>

            {/* Simple navigation so I can move between the main pages */}
            <nav className="flex gap-4 text-sm">
              <Link href="/" className="hover:text-sky-400">
                Home
              </Link>
              <Link href="/topics" className="hover:text-sky-400">
                Topics
              </Link>
            </nav>
          </header>

          {/* This is where the current page gets rendered inside the layout */}
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}


