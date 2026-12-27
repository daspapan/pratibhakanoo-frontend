/**
 * "Parents' favourite reels" and "What parents say".
 * Add a reel: copy its link from Instagram / YouTube / Facebook and add one entry.
 * thumbnail: a still in /public/images/reels (9:16, under 150 KB). If missing, Kuckle art is shown.
 */
export type Platform = "instagram" | "youtube" | "facebook";

export interface Reel {
  id: string;
  title: string;
  platform: Platform;
  url: string;
  thumbnail?: string;
}

export const REELS: Reel[] = [
  {
    id: "kuckle-try-again",
    title: "Kuckle Learns to Try Again",
    platform: "instagram",
    url: "https://www.instagram.com/story_with_pratibha/reel/DgaFT2TpkY3/",
    thumbnail: "/images/stories/DgaFT2TpkY3.webp",
  },
  {
    id: "kuckle-truth",
    title: "Kuckle Tells the Truth",
    platform: "instagram",
    url: "https://www.instagram.com/story_with_pratibha/reel/DgPyl6NJ70O/",
    thumbnail: "/images/stories/DgPyl6NJ70O.webp",
  },
  // TODO: add your best YouTube Shorts and Facebook reels here.
];

/**
 * Parent feedback. ONLY add real words from real parents, with their permission.
 * While this list is empty the section shows an invitation to share feedback instead.
 */
export interface Testimonial {
  quote: string;
  name: string; // e.g. "Neha S."
  detail: string; // e.g. "Mother of a 2-year-old, Bhubaneswar"
}

export const TESTIMONIALS: Testimonial[] = [];
