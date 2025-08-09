import {
  getPopularAnime,
  getAnimeById,
  getTopAnime,
} from "../repositories/animeRepositories";

export default async function AnimeService() {
  const raw = await getPopularAnime();

  const data = raw
    .filter(
      (item: { title_english: null | string }) => item.title_english !== null
    )
    .map(
      (item: {
        mal_id: number;
        title_english: string;
        images: { jpg: { image_url: string } };
        rating: number;
      }) => ({
        id: item.mal_id,
        title: item.title_english,
        image: item.images.jpg.image_url,
        rating: item.rating,
      })
    );
  return data.slice(0, 10);
}

export async function getAnimeDetail(id: string) {
  const raw = await getAnimeById(id);

  return {
    id: raw.mal_id,
    title: raw.title,
    image: raw.images.jpg.image_url,
    rating: raw.rating,
    score: raw.score,
    synopsis: raw.synopsis,
    episodes: raw.episodes,
    status: raw.status,
    genres: raw.genres.map((genre: any) => genre.name),
    producers:
      raw.producers?.map((p: any) => ({ name: p.name, url: p.url })) || [],
    studios: raw.studios?.map((s: any) => ({ name: s.name, url: s.url })) || [],
    licensors:
      raw.licensors?.map((l: any) => ({ name: l.name, url: l.url })) || [],
    trailer: raw.trailer?.url || null,
  };
}

export async function getBestAnime(
  page: number = 1,
  statusFilter: string = "all",
  yearFilter: number | null = null
) {
  const raw = await getTopAnime(page); // Modify if needed to accept filters

  let data = raw.data.map((anime: any) => ({
    id: anime.mal_id,
    title: anime.title,
    image: anime.images.jpg.image_url,
    rating: anime.rating,
    status: anime.status,
    airing: anime.airing,
    aired: anime.aired,
    score: anime.score,
    rank: anime.rank,
    popularity: anime.popularity,
    year: new Date(anime.aired?.from).getFullYear() || null,
  }));

  if (statusFilter !== "all") {
    if (statusFilter === "airing") data = data.filter((a) => a.airing === true);
    else if (statusFilter === "finished")
      data = data.filter((a) => a.status === "Finished Airing");
    else if (statusFilter === "upcoming")
      data = data.filter(
        (a) =>
          a.status !== "Finished Airing" &&
          a.airing === false &&
          a.year >= new Date().getFullYear()
      );
  }

  if (yearFilter) {
    data = data.filter((a) => a.year === yearFilter);
  }

  return {
    data,
    pagination: raw.pagination,
  };
}
