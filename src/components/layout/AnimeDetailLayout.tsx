import AnimeHero from "@/components/container/AnimeHero";
import AnimeDetails from "@/components/container/AnimeDetails";
import AnimeTrailer from "@/components/container/AnimeTrailer";

interface LayoutProps {
  data: any;
}

export default function AnimeDetailLayout({ data }: LayoutProps) {
  return (
    <div className="min-h-screen bg-zinc-900 text-white font-inter">
      <AnimeHero
        title={data?.title || "Anime Title Not Found"}
        score={data?.score ? Number(data.score.toFixed(2)) : null}
        episodes={data?.episodes || null}
        status={data?.status || "N/A"}
        background={
          data?.image ||
          "https://placehold.co/1920x1080/1a202c/e2e8f0?text=Background"
        }
      />

      <AnimeDetails
        poster={
          data?.image ||
          "https://placehold.co/300x450/1a202c/e2e8f0?text=Anime+Poster"
        }
        title={data?.title || "Anime Poster"}
        synopsis={data?.synopsis || "Synopsis not available."}
        rating={data?.rating || "N/A"}
        genres={data?.genres || []}
      />

      {data?.trailer && (
        <AnimeTrailer trailerUrl={data.trailer} title={data?.title || ""} />
      )}
    </div>
  );
}
