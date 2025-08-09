"use client";

interface AnimeDetailsProps {
  synopsis?: string;
  rating?: string;
  genres?: string[];
  producers?: { name: string; url: string }[];
  studios?: { name: string; url: string }[];
  licensors?: { name: string; url: string }[];
}

export default function AnimeDetails({
  synopsis,
  rating,
  genres,
  producers,
  studios,
  licensors,
}: AnimeDetailsProps) {
  return (
    <div className="md:col-span-2">
      <h2 className="text-2xl md:text-3xl font-bold mb-4">Synopsis</h2>
      <p className="text-gray-300 text-lg leading-relaxed mb-6">
        {synopsis || "Synopsis not available."}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-400 text-base mb-6">
        <div>
          <span className="font-semibold text-white">Rating:</span>{" "}
          {rating || "N/A"}
        </div>
        <div>
          <span className="font-semibold text-white">Genres:</span>{" "}
          {genres?.length ? genres.join(", ") : "N/A"}
        </div>
        <div>
          <span className="font-semibold text-white">Producers:</span>{" "}
          {producers?.length
            ? producers.map((p, idx) => (
                <a
                  key={idx}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-400 hover:underline"
                >
                  {p.name}
                  {idx < producers.length - 1 && ", "}
                </a>
              ))
            : "N/A"}
        </div>
        <div>
          <span className="font-semibold text-white">Studios:</span>{" "}
          {studios?.length
            ? studios.map((s, idx) => (
                <a
                  key={idx}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-400 hover:underline"
                >
                  {s.name}
                  {idx < studios.length - 1 && ", "}
                </a>
              ))
            : "N/A"}
        </div>
        <div>
          <span className="font-semibold text-white">Licensors:</span>{" "}
          {licensors?.length
            ? licensors.map((l, idx) => (
                <a
                  key={idx}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-400 hover:underline"
                >
                  {l.name}
                  {idx < licensors.length - 1 && ", "}
                </a>
              ))
            : "N/A"}
        </div>
      </div>
    </div>
  );
}
