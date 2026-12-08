
"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";

export default function PhotoGallery({ images = [] }) {
  const dialogRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeImage = images[activeIndex];

  function openGallery(index) {
    setActiveIndex(index);
    dialogRef.current?.showModal();
  }

  function closeGallery() {
    dialogRef.current?.close();
  }

  function navigateGallery(direction) {
    setActiveIndex(
      (current) => (current + direction + images.length) % images.length
    );
  }

  function handleKeyDown(event) {
    if (event.key === "ArrowLeft") {
      navigateGallery(-1);
    }

    if (event.key === "ArrowRight") {
      navigateGallery(1);
    }
  }

  if (!images.length) return null;

  return (
    <AnimatedSection id="gallery" className="eternal-paper-texture px-6 py-24 sm:py-32">

      <div className="mx-auto max-w-6xl">

        <SectionHeading
          eyebrow="Recuerdos que nos acompañan"
          title="Nuestros momentos"
          description="Pequeños instantes que se convirtieron en grandes recuerdos."
        />

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">

          {images.map((image, index) => (
            <button
              key={image.id}
              type="button"
              onClick={() => openGallery(index)}
              aria-label={`Ampliar fotografía ${index + 1}`}
              className={`group relative aspect-3/4 overflow-hidden rounded-sm bg-(--event-botanical)/20 ${index === 0 ? "col-span-2 aspect-[4/5] sm:col-span-1 sm:aspect-[3/4]" : ""}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 640px) 90vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
              />

              <span className="absolute inset-0 flex items-center justify-center bg-black/15 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <ZoomIn size={30} strokeWidth={1.2} className="text-white" />
              </span>

            </button>
          ))}

        </div>

      </div>

      <dialog
        ref={dialogRef}
        onKeyDown={handleKeyDown}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeGallery();
          }
        }}
        aria-label="Galería de fotografías"
        className="fixed inset-0 m-auto max-h-none w-full max-w-none overflow-hidden bg-transparent p-0 text-white backdrop:bg-black/95"
      >
        <div className="relative flex min-h-dvh items-center justify-center px-12 py-20">

          <button type="button" autoFocus onClick={closeGallery} aria-label="Cerrar galería" className="absolute right-4 top-4 z-20 rounded-full bg-white/10 p-3">
            <X size={25} />
          </button>

          {activeImage && (
            <div className="relative h-[75dvh] w-full max-w-5xl">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          )}

          {images.length > 1 && (
            <>
              <button type="button" onClick={() => navigateGallery(-1)} aria-label="Fotografía anterior" className="absolute left-1 z-10 rounded-full bg-black/50 p-2 sm:left-6">
                <ChevronLeft size={28} />
              </button>

              <button type="button" onClick={() => navigateGallery(1)} aria-label="Fotografía siguiente" className="absolute right-1 z-10 rounded-full bg-black/50 p-2 sm:right-6">
                <ChevronRight size={28} />
              </button>
            </>
          )}

          <p className="absolute bottom-8 font-event text-xs tracking-widest">
            {activeIndex + 1} / {images.length}
          </p>

        </div>
      </dialog>

    </AnimatedSection>
  );
}
