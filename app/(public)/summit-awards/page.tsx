import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Images } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { summitHeroPhoto } from "@/components/summit/gallery";
import SummitGallerySection from "@/components/summit/SummitGallerySection";
import SummitSponsorsSection from "@/components/sponsors/SummitSponsorsSection";
import WhySponsorSection from "@/components/sponsors/WhySponsorSection";
import SponsorshipPackages from "@/components/sponsors/SponsorshipPackages";
import SponsorContactSection from "@/components/sponsors/SponsorContactSection";

export const metadata = buildMetadata({
  title: "Summit & Awards",
  description:
    "The Law x Tech Summit & Awards: highlights and photos from the 2026 edition, the sponsors who made it possible, and how to partner with us on the next one.",
});

export default function SummitAwardsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <Image
          src={summitHeroPhoto.src}
          alt={summitHeroPhoto.alt}
          placeholder="blur"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-[30%_50%] sm:object-[50%_40%]"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#030d1a] via-[#030d1a]/55 to-[#030d1a]/10" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#030d1a]/60 via-transparent to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[70vh] flex flex-col justify-end pt-40 pb-14 sm:pb-20">
          <span className="text-white/70 text-sm font-semibold uppercase tracking-widest">
            Summit &amp; Awards 2026
          </span>
          <h1 className="mt-3 max-w-3xl text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.05]">
            The Law x Tech Summit &amp; Awards
          </h1>
          <p className="mt-5 max-w-xl text-white/80 text-base leading-relaxed">
            Thank you to everyone who joined us at The Zone, Lagos on 28
            November 2026 to spotlight Nigerian legal technology.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link
              href="#gallery"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-teal text-white font-semibold rounded-xl hover:bg-teal-dark transition-colors text-sm"
            >
              <Images className="w-4 h-4" aria-hidden="true" />
              View the Gallery
            </Link>
            <Link
              href="#sponsor"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-white/25 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors text-sm backdrop-blur-sm"
            >
              Sponsor the Next Edition
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <SummitGallerySection />
      <SummitSponsorsSection />
      <WhySponsorSection />
      <SponsorshipPackages />
      <SponsorContactSection />
    </>
  );
}
