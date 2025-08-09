import React from "react";
import AnimeCard from "@/components/ui/AnimeCard";

interface AnimeSliderProps {
  data: any[];
}

export default function AnimeSlider({ data }: AnimeSliderProps) {
  // You can add slider library here like react-slick or just use native scroll with buttons

  return (
    <div className="relative overflow-hidden">
      <h2 className="text-2xl font-bold text-pink-400 mb-4">Trending 2025</h2>
      <div className="flex space-x-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory">
        {data.map((anime) => (
          <div key={anime.id} className="snap-start flex-shrink-0 w-40">
            <AnimeCard
              id={anime.id}
              title={anime.title}
              image={anime.image}
              score={anime.score}
              status={anime.status}
              genres={anime.genres}
            />
          </div>
        ))}
      </div>
      {/* Add left/right buttons to scroll container if you want */}
    </div>
  );
}
