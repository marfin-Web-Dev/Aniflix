"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getBestAnime } from "@/lib/services/animeService";
import AnimeCard from "@/components/ui/AnimeCard";

function sortByLatest(data: any[]) {
  return data.slice().sort((a, b) => {
    const dateA = new Date(a.aired?.from || 0).getTime();
    const dateB = new Date(b.aired?.from || 0).getTime();
    return dateB - dateA;
  });
}

function uniqueFilter(data: any[]) {
  return data.filter(
    (anime, index, self) => index === self.findIndex((a) => a.id === anime.id)
  );
}

export default function Home() {
  const [page, setPage] = useState(1);

  const { data, isLoading, error, isFetching } = useQuery({
    queryKey: ["top-anime", page],
    queryFn: () => getBestAnime(page),
    keepPreviousData: true,
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error fetching anime</div>;

  // Separate by status
  const airingData = data.data.filter((anime) => anime.airing === true);
  const finishedData = data.data.filter(
    (anime) => anime.status === "Finished Airing"
  );
  const upcomingData = data.data.filter(
    (anime) => anime.status !== "Finished Airing" && anime.airing === false // or some logic for upcoming
  );

  return (
    <div className="min-h-screen bg-[#1a0b1f] text-white p-6 md:p-8">
      <h1 className="text-4xl font-bold mb-10 text-pink-400 text-center">
        🔥 Top Anime Picks
      </h1>

      {/* Currently Airing */}
      <section className="mb-12">
        <h2 className="text-3xl font-semibold mb-6 border-b border-pink-400 pb-2">
          🔥 Currently Airing
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {sortByLatest(uniqueFilter(airingData)).map((anime) => (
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

      {/* Finished Airing */}
      <section className="mb-12">
        <h2 className="text-3xl font-semibold mb-6 border-b border-pink-400 pb-2">
          ✅ Finished Airing
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {sortByLatest(uniqueFilter(finishedData)).map((anime) => (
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

      {/* Upcoming */}
      <section className="mb-12">
        <h2 className="text-3xl font-semibold mb-6 border-b border-pink-400 pb-2">
          ⏳ Upcoming
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {sortByLatest(uniqueFilter(upcomingData)).map((anime) => (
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

      {/* Pagination */}
      <div className="flex justify-center items-center gap-4 mt-10">
        <button
          onClick={() => setPage((old) => Math.max(old - 1, 1))}
          disabled={page === 1}
          className="bg-pink-500 hover:bg-pink-600 px-4 py-2 rounded disabled:opacity-50"
        >
          ⬅ Prev
        </button>

        <span className="text-lg">
          Page {page} {isFetching && <span className="text-sm">...</span>}
        </span>

        <button
          onClick={() => {
            if (data.pagination?.has_next_page) {
              setPage((old) => old + 1);
            }
          }}
          disabled={!data.pagination?.has_next_page}
          className="bg-pink-500 hover:bg-pink-600 px-4 py-2 rounded disabled:opacity-50"
        >
          Next ➡
        </button>
      </div>
    </div>
  );
}
