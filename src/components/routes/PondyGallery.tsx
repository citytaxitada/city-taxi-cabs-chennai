import auroville from "@/assets/pondy/auroville-matrimandir.webp.asset.json";
import whiteTown from "@/assets/pondy/white-town-pondicherry.webp.asset.json";
import frenchColony from "@/assets/pondy/french-colony-pondicherry.webp.asset.json";
import arch from "@/assets/pondy/puducherry-arch-gateway.webp.asset.json";
import templeEntrance from "@/assets/pondy/manakula-vinayagar-temple-entrance.webp.asset.json";
import templeInterior from "@/assets/pondy/manakula-vinayagar-temple-interior.webp.asset.json";
import pichavaram from "@/assets/pondy/pichavaram-mangrove-forest.webp.asset.json";
import jipmer from "@/assets/pondy/jipmer-pondicherry.webp.asset.json";

export const POND_PHOTOS = [
  { src: auroville.url, alt: "Auroville Matrimandir golden dome at sunrise — Pondicherry", caption: "Auroville Matrimandir" },
  { src: whiteTown.url, alt: "Yellow heritage villa in White Town Pondicherry French Quarter", caption: "White Town heritage villa" },
  { src: frenchColony.url, alt: "French colony Pondicherry mustard-yellow colonial street with lanterns", caption: "French colony street" },
  { src: arch.url, alt: "Puducherry arch gateway welcoming travellers to the union territory", caption: "Puducherry welcome arch" },
  { src: templeEntrance.url, alt: "Arulmigu Manakula Vinayagar temple decorated entrance gopuram", caption: "Manakula Vinayagar gopuram" },
  { src: templeInterior.url, alt: "Painted pillars inside Manakula Vinayagar temple Pondicherry", caption: "Temple interior corridor" },
  { src: pichavaram.url, alt: "Pichavaram mangrove forest entrance sign near Pondicherry", caption: "Pichavaram mangrove forest" },
  { src: jipmer.url, alt: "JIPMER Jawaharlal Institute of Postgraduate Medical Education and Research gateway Pondicherry", caption: "JIPMER campus" },
];

interface Props {
  heading?: string;
  subhead?: string;
}

const PondyGallery = ({
  heading = "Pondicherry — In Pictures",
  subhead = "Real photographs from our drivers and customers across Pondicherry's iconic locations.",
}: Props) => (
  <section className="py-12 bg-background" aria-label="Pondicherry photo gallery">
    <div className="container mx-auto px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">{heading}</h2>
        <p className="text-sm text-muted-foreground mb-6 max-w-3xl">{subhead}</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {POND_PHOTOS.map((p) => (
            <figure key={p.src} className="group relative overflow-hidden rounded-lg border border-border">
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                decoding="async"
                width={800}
                height={1066}
                className="w-full h-48 md:h-56 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-3 py-2 text-xs text-white">
                {p.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default PondyGallery;
