"use client";

import Image from "next/image";

interface AnimePosterProps {
  image: string;
  title: string;
}

export default function AnimePoster({ image, title }: AnimePosterProps) {
  return (
    <div className="flex justify-center md:justify-start">
      <div className="relative aspect-[2/3] w-full max-w-xs md:max-w-sm rounded-lg overflow-hidden shadow-xl">
        <Image
          src={image}
          alt={`${title} poster`}
          fill
          sizes="(max-width: 768px) 80vw, 300px"
          quality={90}
          priority
          className="object-cover"
        />
      </div>
    </div>
  );
}
