"use client";

import Image from "next/image";

interface AnimeHeroProps {
  title: string;
  score?: number;
  episodes?: number;
  status?: string;
  background: string;
}

export default function AnimeHero({
  title,
  score,
  episodes,
  status,
  background,
}: AnimeHeroProps) {
  return (
    <div className="relative h-[50vh] md:h-[70vh] flex items-end p-4 md:p-8 bg-black">
      {/* Blurred background */}
      <Image
        src={background}
        alt={`${title} background`}
        fill
        sizes="100vw"
        priority
        quality={50}
        className="object-cover blur-lg scale-110"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">
          {title}
        </h1>
        <div className="flex items-center space-x-4 text-lg md:text-xl font-medium mb-4">
          <span className="bg-blue-600 px-3 py-1 rounded-full shadow-md">
            Score: {score?.toFixed(2) || "N/A"}
          </span>
          <span className="text-gray-300">Episodes: {episodes || "N/A"}</span>
          <span className="text-gray-300">Status: {status || "N/A"}</span>
        </div>
        <button className="bg-white text-black font-bold py-3 px-8 rounded-full text-lg hover:bg-gray-300 transition-colors shadow-lg flex items-center space-x-2">
          <svg
            className="h-6 w-6"
            fill="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
          <span>Play</span>
        </button>
      </div>
    </div>
  );
}
