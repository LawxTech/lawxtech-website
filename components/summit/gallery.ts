import type { StaticImageData } from "next/image";
import heroImg from "@/public/assets/summit/gallery/summit-2026-hero.jpg";
import photo01 from "@/public/assets/summit/gallery/summit-2026-01.jpg";
import photo02 from "@/public/assets/summit/gallery/summit-2026-02.jpg";
import photo03 from "@/public/assets/summit/gallery/summit-2026-03.jpg";
import photo04 from "@/public/assets/summit/gallery/summit-2026-04.jpg";
import photo05 from "@/public/assets/summit/gallery/summit-2026-05.jpg";
import photo06 from "@/public/assets/summit/gallery/summit-2026-06.jpg";
import photo07 from "@/public/assets/summit/gallery/summit-2026-07.jpg";
import photo08 from "@/public/assets/summit/gallery/summit-2026-08.jpg";

/** Photos from the Law x Tech Summit & Awards 2026, by Ghodz Eye. */
export type GalleryPhoto = {
  src: StaticImageData;
  alt: string;
};

export const summitHeroPhoto: GalleryPhoto = {
  src: heroImg,
  alt: "Guests seated at blue-draped tables applauding as a speaker takes the stage at the Law x Tech Summit & Awards 2026.",
};

/** In display order: the first is the large tile, the last the wide one. */
export const summitGalleryPhotos: GalleryPhoto[] = [
  {
    src: photo01,
    alt: "The host speaking at the podium beside the Nigeria's Home for Law & Technology banner.",
  },
  {
    src: photo02,
    alt: "The Law x Tech volunteer team in matching Law x Tech T-shirts.",
  },
  {
    src: photo03,
    alt: "The host addressing guests from the floor with a microphone.",
  },
  {
    src: photo04,
    alt: "An attendee asking a question from the audience.",
  },
  {
    src: photo05,
    alt: "Attendees posing with a social media photo frame in front of the summit backdrop.",
  },
  {
    src: photo06,
    alt: "Two guests shaking hands at the registration desk.",
  },
  {
    src: photo07,
    alt: "A guest smiling during a session.",
  },
  {
    src: photo08,
    alt: "Guests seated at tables following a session.",
  },
];
