"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { fadeIn, scaleIn, staggerContainer } from "@/lib/animations";
import { SUMMIT_GALLERY_URL } from "@/lib/constants";
import { summitGalleryPhotos } from "./gallery";

/** Tile shapes for the bento grid, by position. */
function tileClass(index: number, total: number) {
  if (index === 0) return "col-span-2 row-span-2";
  if (index === total - 1) return "col-span-2";
  return "";
}

export default function SummitGallerySection() {
  const total = summitGalleryPhotos.length;

  return (
    <section
      id="gallery"
      className="bg-white py-16 sm:py-24 border-b border-border-brand scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10"
        >
          <div>
            <span className="text-teal text-sm font-semibold uppercase tracking-widest">
              Gallery
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-navy tracking-tight">
              Moments from Summit 2026
            </h2>
          </div>
          <p className="text-muted-brand text-sm">Photos by Ghodz Eye</p>
        </motion.div>

        <motion.ul
          variants={staggerContainer(0.06)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[150px] sm:auto-rows-[200px] lg:auto-rows-[220px] gap-3 sm:gap-4"
        >
          {summitGalleryPhotos.map((photo, i) => (
            <motion.li
              key={photo.src.src}
              variants={scaleIn}
              className={`relative overflow-hidden rounded-2xl bg-surface ${tileClass(i, total)}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                placeholder="blur"
                fill
                sizes={
                  i === 0 || i === total - 1
                    ? "(min-width: 1024px) 640px, 100vw"
                    : "(min-width: 1024px) 320px, 50vw"
                }
                className="object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </motion.li>
          ))}
        </motion.ul>

        <div className="mt-10 flex justify-center">
          <a
            href={SUMMIT_GALLERY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-teal text-white font-semibold rounded-xl hover:bg-teal-dark transition-colors text-sm"
          >
            See More Photos
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
