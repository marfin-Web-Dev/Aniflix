// app/genre/page.tsx
export const dynamic = "force-dynamic"; // Optional, to always fetch fresh data

async function getAnimeGenres() {
  const res = await fetch("https://api.jikan.moe/v4/genres/anime", {
    next: { revalidate: 60 }, // ISR - revalidasi setiap 60 detik
  });

  if (!res.ok) {
    throw new Error("Failed to fetch genres");
  }

  const json = await res.json();
  return json.data;
}

export default async function GenrePage() {
  const genres = await getAnimeGenres();

  return (
    <div className="min-h-screen bg-zinc-900 text-white p-8">
      <h1 className="text-3xl font-bold mb-6 text-blue-400">Anime Genres</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {genres.map((genre: any) => (
          <div
            key={genre.mal_id}
            className="bg-zinc-800 p-4 rounded-lg shadow hover:shadow-lg transition"
          >
            <h2 className="text-xl font-semibold">{genre.name}</h2>
            <p className="text-sm text-zinc-400">Type: {genre.type}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
