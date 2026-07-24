"use client";

import { useState } from "react";
import Link from "next/link";
import { categories } from "@/data/leaders";

const stats = [
  { label: "Total Votes Cast", value: "24,567", icon: "🗳️" },
  { label: "Registered Voters", value: "12,345", icon: "👥" },
  { label: "Active Categories", value: "4", icon: "📋" },
  { label: "Counties Covered", value: "47", icon: "🗺️" },
];

export default function HomePage() {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-600 via-black to-red-600 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-9xl font-black">KE</div>
          <div className="absolute bottom-10 right-10 text-9xl font-black">VOTE</div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 py-20 sm:py-28 text-center">
          <div className="inline-block mb-6 px-4 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium">
            🇰🇪 Kenya Online Polling Platform
          </div>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight">
            Your Voice, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-red-300">
              Your Vote
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10">
            Participate in Kenya&apos;s most interactive online poll. Vote for your favorite leaders
            across all categories and make your opinion heard. Only KES 10 per vote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="#categories"
              className="px-8 py-4 bg-white text-green-700 font-bold rounded-xl hover:bg-green-50 transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              Start Voting Now
            </Link>
            <a
              href="#stats"
              className="px-8 py-4 border-2 border-white/50 text-white font-bold rounded-xl hover:bg-white/10 transition-all duration-300"
            >
              View Results
            </a>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl p-6 text-center shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="max-w-7xl mx-auto px-4 pb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Choose a Category to Vote
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Select from the leadership categories below. Each vote costs KES 10 via M-Pesa.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/vote/${cat.id}`}
              onMouseEnter={() => setHoveredCategory(cat.id)}
              onMouseLeave={() => setHoveredCategory(null)}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <div className={`h-32 bg-gradient-to-br ${cat.color} flex items-center justify-center`}>
                <span className="text-6xl group-hover:scale-125 transition-transform duration-500">
                  {cat.icon}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{cat.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{cat.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-sm font-semibold text-green-600 group-hover:text-green-700">
                    Vote Now →
                  </span>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                    KES 10/vote
                  </span>
                </div>
              </div>
              {hoveredCategory === cat.id && (
                <div className="absolute inset-0 ring-4 ring-green-400 rounded-2xl pointer-events-none animate-pulse" />
              )}
            </Link>
          ))}
        </div>
      </section>

      {/* How it Works */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 text-center mb-12">
            How It Works
          </h2>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Pick a Category",
                desc: "Choose from MP, Senator, Governor, or MCA categories",
                icon: "📱",
              },
              {
                step: "2",
                title: "Choose Your Leader",
                desc: "Browse candidates and tap the vote button on your favorite",
                icon: "✅",
              },
              {
                step: "3",
                title: "Pay & Confirm",
                desc: "Pay KES 10 via M-Pesa and your vote is instantly counted",
                icon: "💳",
              },
            ].map((item) => (
              <div key={item.step} className="text-center bg-white p-8 rounded-2xl shadow-sm">
                <div className="w-12 h-12 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="text-2xl font-bold mb-4">
            🇰🇪 <span className="text-green-400">Kenya</span>Vote
          </div>
          <p className="text-gray-400 text-sm mb-6">
            An online polling platform for Kenyan citizens. This is not an official IEBC platform.
          </p>
          <p className="text-gray-500 text-xs">
            © 2026 KenyaVote. All rights reserved. For demonstration purposes only.
          </p>
        </div>
      </footer>
    </div>
  );
}
