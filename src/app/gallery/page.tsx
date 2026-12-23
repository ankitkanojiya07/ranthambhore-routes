import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";
import { SocialIcon } from "@/components/icons";
import { PageHero } from "@/components/ui";
import { galleryOrder, photos } from "@/data/photos";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Ranthambore Safari Gallery",
  description: "Tigers, leopards, sloth bears, birds and the ruins of Ranthambore Fort — photographs from safaris in Ranthambore National Park.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  const youtube = site.socials.find((s) => s.name === "YouTube");
  const instagram = site.socials.find((s) => s.name === "Instagram");
  return (
    <>
      <PageHero
        photo="tigersRearing"
        size="sm"
        kicker="Gallery"
        title="Moments from Ranthambore"
        lede="Tigers on ancient trails, leopards at dusk, birds on the lakes — tap any photograph to view it full size."
        crumbs={[{ label: "Gallery", href: "/gallery" }]}
      />
      <section className="py-14 md:py-20">
        <div className="container-x">
          <Gallery items={galleryOrder.map((id) => photos[id])} />
        </div>
      </section>
      <section className="bg-cream py-16">
        <div className="container-x flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-3xl md:text-4xl">Safari videos & daily sightings</h2>
            <p className="mt-2 text-muted">Follow along on YouTube and Instagram for the latest from the park.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {youtube && (
              <a href={youtube.href} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
                <SocialIcon name="YouTube" width={18} height={18} /> Watch on YouTube
              </a>
            )}
            {instagram && (
              <a href={instagram.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-dark">
                <SocialIcon name="Instagram" width={18} height={18} /> Instagram
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
