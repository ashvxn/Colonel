"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { GALLERY_PHOTOS } from "@/lib/galleryPhotos";
import { Icon } from "./Icons";
import { RevealOnScroll } from "./RevealOnScroll";

export function EventGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const showPrev = useCallback(
    () => setActiveIndex((i) => (i === null ? null : (i - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length)),
    [],
  );
  const showNext = useCallback(
    () => setActiveIndex((i) => (i === null ? null : (i + 1) % GALLERY_PHOTOS.length)),
    [],
  );

  useEffect(() => {
    if (activeIndex === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIndex, close, showPrev, showNext]);

  return (
    <>
      <div className="mst-gallery-masonry">
        {GALLERY_PHOTOS.map((photo, idx) => (
          <RevealOnScroll
            key={photo.src}
            className="mst-gallery-item"
            delay={(idx % 6) * 0.06}
          >
            <button
              type="button"
              className="mst-gallery-trigger"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Open photo ${idx + 1} of ${GALLERY_PHOTOS.length}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 1000px) 33vw, (min-width: 640px) 50vw, 100vw"
                style={{ width: "100%", height: "auto" }}
              />
            </button>
          </RevealOnScroll>
        ))}
      </div>

      {activeIndex !== null && (
        <div
          className="mst-lightbox-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <button type="button" className="mst-iconbtn mst-lightbox-close" aria-label="Close" onClick={close}>
            <Icon name="close" style={{ width: 18, height: 18 }} />
          </button>
          <button
            type="button"
            className="mst-iconbtn mst-lightbox-nav prev"
            aria-label="Previous photo"
            onClick={showPrev}
          >
            <Icon name="arrow" style={{ width: 18, height: 18, transform: "rotate(180deg)" }} />
          </button>
          <button
            type="button"
            className="mst-iconbtn mst-lightbox-nav next"
            aria-label="Next photo"
            onClick={showNext}
          >
            <Icon name="arrow" style={{ width: 18, height: 18 }} />
          </button>

          <figure className="mst-lightbox-figure">
            <Image
              key={GALLERY_PHOTOS[activeIndex].src}
              src={GALLERY_PHOTOS[activeIndex].src}
              alt={GALLERY_PHOTOS[activeIndex].alt}
              width={GALLERY_PHOTOS[activeIndex].width}
              height={GALLERY_PHOTOS[activeIndex].height}
              sizes="92vw"
              style={{ width: "auto", height: "auto", maxWidth: "100%", maxHeight: "76vh" }}
              priority
            />
            <figcaption className="mst-lightbox-caption">
              Photo {activeIndex + 1} of {GALLERY_PHOTOS.length} &middot; Major Sandeep Unnikrishnan Ashok Chakra Memorial Conclave 2026
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
