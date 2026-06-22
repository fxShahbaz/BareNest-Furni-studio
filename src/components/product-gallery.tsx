"use client";

import { useState } from "react";
import Image from "next/image";
import ProductImage from "@/components/product-image";

type Props = {
  images: string[];
  name: string;
  material: string;
};

export default function ProductGallery({ images, name, material }: Props) {
  const [active, setActive] = useState(0);
  const mainSrc = images[active] ?? images[0];

  return (
    <div>
      <div className="relative aspect-[5/4] overflow-hidden rounded-3xl bg-cream">
        <ProductImage
          src={mainSrc}
          alt={name}
          sizes="(min-width: 768px) 58vw, 100vw"
          className="object-cover"
          priority
          iconClassName="h-24 w-24"
        />
        <span className="absolute left-4 top-4 rounded-full bg-bone/90 px-3 py-1 text-[11px] uppercase tracking-[0.2em]">
          {material}
        </span>
      </div>
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-3 gap-3">
          {images.map((src, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1} of ${name}`}
              aria-current={i === active}
              className={`relative aspect-[4/3] overflow-hidden rounded-2xl bg-cream transition ${
                i === active
                  ? "ring-2 ring-ink ring-offset-2 ring-offset-bone"
                  : "opacity-80 hover:opacity-100"
              }`}
            >
              <Image
                src={src}
                alt={`${name} detail ${i + 1}`}
                fill
                sizes="20vw"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
