/**
 * Verbatim Google Business Profile reviews, copied by the owner from the live
 * profile on 2026-10-30. Display-only: never emit these as JSON-LD (see
 * src/config/ratingConfig.ts and scripts/audit-review-snippets.mjs).
 * Months are approximate, derived from Google's "N weeks ago" on that date.
 */
import gopal from "@/assets/reviews/review-gopal.png.asset.json";
import natalia from "@/assets/reviews/review-natalia.png.asset.json";
import subhajit from "@/assets/reviews/review-subhajit.png.asset.json";
import tinush from "@/assets/reviews/review-tinush.png.asset.json";
import chandan from "@/assets/reviews/review-chandan.png.asset.json";

export interface GoogleReview {
  name: string;
  avatar: string;
  stars: number;
  month: string;
  localGuide?: boolean;
  text: string[];
}

export const GOOGLE_REVIEWS_CAPTURED = "2026-10-30";

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    name: "Natalia Ivanova",
    avatar: natalia.url,
    stars: 5,
    month: "Oct 2026",
    localGuide: true,
    text: ["Thanks for quick responses and good service!"],
  },
  {
    name: "Subhajit Mishra",
    avatar: subhajit.url,
    stars: 5,
    month: "Sep 2026",
    text: [
      "Excellent service. Very cooperative. Car was in very good condition.No advance payment. Driver Ramakrishnan R was well-behaved and respectful. 👍",
    ],
  },
  {
    name: "Gopal Reddy",
    avatar: gopal.url,
    stars: 5,
    month: "Aug 2026",
    text: [
      "Mr. Suresh provides the communication very clear with driver contact details and vehicle details.",
      "The cab reached well prior to the scheduled time and confirmed by the driver Mr. Sivanesan the location.",
      "The car was very clean and driving was amazing, we felt that sitting in a very high end range car. The driver experienced and driven very smooth and we set relaxed.",
      "The cost is good for the service provided.",
      "we prefer always to book the cabs in near future with City cabs chennai.",
      "Great work, keep going.",
    ],
  },
  {
    name: "tinush saseendran",
    avatar: tinush.url,
    stars: 5,
    month: "Aug 2026",
    localGuide: true,
    text: [
      "Nice experience. I have booked twice. And will continue. Prompt service. In time cab availability. Outstation and inside city cabs available. Thank you",
    ],
  },
  {
    name: "chandan singhania",
    avatar: chandan.url,
    stars: 4,
    month: "Jul 2026",
    text: ["Car AC WAS NOT WORKING PROPERLY.BUT DRIVER WAS GOOD"],
  },
];
