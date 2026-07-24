import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KenyaVote - Online Polling Platform",
  description: "Vote for your favorite Kenyan leaders online. MPs, Senators, Governors & MCAs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50 text-gray-900">
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
            <a href="/" className="flex items-center gap-2 font-extrabold text-xl">
              <span className="text-2xl">🇰🇪</span>
              <span>
                <span className="text-green-600">Kenya</span>
                <span className="text-red-600">Vote</span>
              </span>
            </a>
            <div className="hidden sm:flex items-center gap-1 text-sm">
              <a href="/vote/mp" className="px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors font-medium text-gray-700">MPs</a>
              <a href="/vote/senator" className="px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors font-medium text-gray-700">Senators</a>
              <a href="/vote/governor" className="px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors font-medium text-gray-700">Governors</a>
              <a href="/vote/mca" className="px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors font-medium text-gray-700">MCAs</a>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="bg-green-100 text-green-700 px-3 py-1.5 rounded-full font-bold">
                KES 10/vote
              </span>
            </div>
          </div>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}
