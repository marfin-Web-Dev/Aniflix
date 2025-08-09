"use client";
import { usePopularAnimeQuery } from "@/hooks/query/usePopularAnimeQuery";

type Anime = {
  mal_id: number;
  title: string;
};

export default function PopularAnimeList() {
  const { data, isLoading, error } = usePopularAnimeQuery();

  console.log(data);
  if (isLoading) return <p>Loading...</p>;

  if (error) return <p>{(error as Error).message}</p>;

  return (
    <div>
      <ul>
        {data.map((anime: Anime) => (
          <li key={anime.mal_id}>{anime.title}</li>
        ))}
      </ul>
    </div>
  );
}
