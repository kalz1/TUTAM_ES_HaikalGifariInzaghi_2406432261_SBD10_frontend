import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "My Notes App",
  description: "Aplikasi catatan sederhana dengan Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Navbar */}
        <nav className="bg-white shadow-sm border-b border-gray-200 py-4 px-6">
          <div className="max-w-4xl mx-auto flex justify-between items-center">
            {/* Logo  */}
            <Link href="/" className="text-xl font-bold text-blue-600">
              NoteApp
            </Link>

            {/* Menu Login & Register */}
            <div className="flex items-center gap-4">
              <Link href="/login" className="text-gray-600 hover:text-blue-600 font-medium transition">
                Login
              </Link>
              <Link href="/register" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 font-medium transition shadow-sm">
                Register
              </Link>
            </div>
          </div>
        </nav>

        {/* page.tsx */}
        {children}
      </body>
    </html>
  );
}