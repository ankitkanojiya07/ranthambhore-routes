/**
 * Review-platform ratings shown in the strip under the homepage hero.
 *
 * The strip stays hidden while this list is empty. Only add figures copied from the live
 * profile (rating, number of reviews and the profile link), and update them when they change.
 *
 * Example:
 *   { platform: "Google", rating: 4.9, count: 120, url: "https://g.page/r/…" },
 *   { platform: "Tripadvisor", rating: 5.0, count: 85, url: "https://www.tripadvisor.in/…" },
 */
export type Rating = {
  platform: string;
  /** Out of 5, exactly as the platform shows it. */
  rating: number;
  /** Number of reviews on that platform. */
  count: number;
  /** Public profile page, so visitors can check the reviews themselves. */
  url: string;
};

export const ratings: Rating[] = [];
