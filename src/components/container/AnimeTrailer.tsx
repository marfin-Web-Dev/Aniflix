"use client";

import { useState } from "react";
import { convertYouTubeToEmbed } from "@/helper/utils";

interface TrailerProps {
  trailerUrl: string;
  title: string;
}

export default function AnimeTrailer({ trailerUrl, title }: TrailerProps) {
  const [showTrailer, setShowTrailer] = useState(false);

  return (
    <div className="max-w-screen-xl mx-auto p-4 md:p-8 mt-8">
      <h2 className="text-2xl md:text-3xl font-bold mb-4 text-pink-400">
        Trailer
      </h2>
      {showTrailer ? (
        <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
          <iframe
            className="absolute top-0 left-0 w-full h-full rounded-lg shadow-xl"
            src={convertYouTubeToEmbed(trailerUrl)}
            title={`${title} Trailer`}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : (
        <button
          onClick={() => setShowTrailer(true)}
          className="bg-pink-500 hover:bg-pink-600 px-6 py-3 rounded-lg font-bold text-white"
        >
          Play Trailer
        </button>
      )}
    </div>
  );
}
