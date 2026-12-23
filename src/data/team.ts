/**
 * The people behind each safari, shown on the homepage.
 *
 * `founder` is always shown. `team` (naturalists, guides, planners) shows as a row of cards
 * once at least one person is added. Use real names and roles.
 * People are shown with their initials in a sand-coloured ring (see Monogram in components/ui.tsx), never with photographs.
 *
 * Example team member:
 *   { name: "…", role: "Senior naturalist", since: "Guiding since 2010", bio: "…" },
 */
export type Person = {
  name: string;
  role: string;
  /** Short label such as "Guiding since 2010". */
  since?: string;
  bio: string;
};

export const founder: Person = {
  name: "Amit Sharma",
  role: "Founder",
  since: "15+ years in Ranthambore tourism",
  bio: "With over 15 years of hands-on experience in Ranthambore tourism, Amit Sharma has built strong relationships across the region’s hospitality and wildlife ecosystem. His deep understanding of the destination, combined with a commitment to personalised service, forms the foundation of Ranthambore Routes.",
};

export const team: Person[] = [];
