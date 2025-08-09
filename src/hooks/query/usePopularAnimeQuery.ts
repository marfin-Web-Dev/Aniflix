import { useQuery } from "@tanstack/react-query";
import AnimeService from "@/lib/services/animeService";

export function usePopularAnimeQuery() {
  const query = useQuery({
    queryKey: ["popular-anime"],
    queryFn: AnimeService,
  });
  return query;
}
