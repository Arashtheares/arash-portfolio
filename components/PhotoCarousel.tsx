"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const photos = ["/me/photo1.jpeg", "/me/photo2.jpeg"];

export default function PhotoCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (photos.length <= 1) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % photos.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  if (photos.length === 0) return null;

  return (
    <div className="relative w-full max-w-xs mx-auto">
      <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-neutral-700 bg-neutral-900/60">
        {photos[index] && (
          <Image
            src={photos[index]}
            alt={`Photo ${index + 1}`}
            width={400}
            height={500}
            className="h-full w-full object-cover"
          />
        )}
      </div>
    </div>
  );
}
