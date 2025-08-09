export async function getPopularAnime() {
  try {
    const res = await fetch("https://api.jikan.moe/v4/top/anime");

    if (!res.ok) {
      throw new Error(`Failed to fetch popular anime: ${res.status}`);
    }

    const json = await res.json();
    return json.data;
  } catch (err) {
    console.error("Error fetching popular anime:", err);
    return [];
  }
}

export async function getAnimeById(id: string): Promise<any> {
  const res = await fetch(`https://api.jikan.moe/v4/anime/${id}`);

  if (!res.ok) {
    throw new Error(`Failed to fetch detail anime: ${res.status}`);
  }
  const data = await res.json();
  return data.data;
}

export async function getTopAnime(page: number = 1) {
  const res = await fetch(`https://api.jikan.moe/v4/top/anime?page=${page}`);
  if (!res.ok) throw new Error("Failed to fetch top anime");
  return res.json();
}

export async function getAnimeList(page: number) {
  const res = await fetch(
    `https://api.jikan.moe/v4/anime?page=${page}&limit=12`
  );
  if (!res.ok) throw new Error("Failed to fetch anime list");
  return res.json();
}
