"use client";

import Image from "next/image";
import Link from "next/link";

interface AnimeCardProps {
  id: string | number;
  title: string;
  image: string;
  score?: number;
  status?: string;
  genres?: string[];
  index?: number;
}

export default function AnimeCard({
  id,
  title,
  image,
  score,
  status,
  genres,
  index,
}: AnimeCardProps) {
  return (
    <Link
      href={`/anime/${id}`}
      className="group bg-[#2a1039] rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transform hover:scale-[1.03] transition-all duration-300 flex flex-col"
    >
      {/* Poster */}
      <div className="relative aspect-[2/3]">
        <span className="absolute top-2 left-2 bg-purple-600 text-white text-xs font-semibold px-2 py-1 rounded shadow z-10">
          ⭐ {score?.toFixed(2) || "N/A"}
        </span>

        <Image
          src={image}
          alt={`Poster ${title}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 300px"
          priority={index !== undefined && index < 6}
          quality={85}
          className="object-cover group-hover:opacity-90 transition-opacity duration-200"
        />

        {genres && genres.length > 0 && (
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-sm px-2 text-center transition">
            {genres.join(", ")}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <h2 className="text-lg font-semibold text-white leading-tight line-clamp-2">
          {title}
        </h2>
        <p className="text-sm text-zinc-400">Status: {status || "N/A"}</p>
      </div>
    </Link>
  );
}
