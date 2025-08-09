import React from "react";
import AnimeCard from "@/components/ui/AnimeCard";
import Link from "next/link";

interface AnimeSectionProps {
  title: string;
  data: any[];
  linkTo: string;
}

export default function AnimeSection({
  title,
  data,
  linkTo,
}: AnimeSectionProps) {
  return (
    <section className="mb-12">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-3xl font-semibold border-b border-pink-400 pb-2">
          {title}
        </h2>
        <Link href={linkTo}>
          <a className="text-pink-400 hover:underline">See More &rarr;</a>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {data.slice(0, 10).map((anime) => (
          <AnimeCard
            key={anime.id}
            id={anime.id}
            title={anime.title}
            image={anime.image}
            score={anime.score}
            status={anime.status}
            genres={anime.genres}
          />
        ))}
      </div>
    </section>
  );
}
