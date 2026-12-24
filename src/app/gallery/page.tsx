import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";
import { PageHero } from "@/components/ui";
import { galleryOrder, photos } from "@/data/photos";

export const metadata: Metadata = {
  title: "Ranthambore Safari Gallery",
  description: "Tigers, leopards, sloth bears, birds and the ruins of Ranthambore Fort — photographs from safaris in Ranthambore National Park.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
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
    </>
  );
}
