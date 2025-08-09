"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getAnimeDetail } from "@/lib/services/animeService";
import AnimeHero from "@/components/container/AnimeHero";
import AnimePoster from "@/components/ui/AnimePoster";
import AnimeDetails from "@/components/container/AnimeDetails";
import AnimeTrailer from "@/components/container/AnimeTrailer";

export default function AnimeId() {
  const { id } = useParams();

  const { data, isLoading, error } = useQuery({
    queryKey: ["anime-detail", id],
    queryFn: () => getAnimeDetail(id as string),
    enabled: !!id,
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading anime detail</div>;

  return (
    <div className="min-h-screen bg-zinc-900 text-white font-inter">
      <AnimeHero
        title={data?.title || "Anime Title Not Found"}
        score={data?.score}
        episodes={data?.episodes}
        status={data?.status}
        background={
          data?.image ||
          "https://placehold.co/1920x1080/1a202c/e2e8f0?text=Background"
        }
      />

      <div className="max-w-screen-xl mx-auto p-4 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
        <AnimePoster
          image={
            data?.image ||
            "https://placehold.co/300x450/1a202c/e2e8f0?text=Anime+Poster"
          }
          title={data?.title || "Anime Poster"}
        />
        <AnimeDetails
          synopsis={data?.synopsis}
          rating={data?.rating}
          genres={data?.genres}
          producers={data?.producers}
          studios={data?.studios}
          licensors={data?.licensors}
        />
      </div>

      {data?.trailer && (
        <AnimeTrailer trailerUrl={data.trailer} title={data.title} />
      )}
    </div>
  );
}
