import Image from "next/image";
import { photos, type Photo, type PhotoId } from "@/data/photos";

type Props = {
  photo: Photo | PhotoId;
  sizes: string;
  className?: string;
  priority?: boolean;
  /** Fill the (relatively positioned) parent instead of using intrinsic size. */
  fill?: boolean;
  alt?: string;
  position?: string;
};

export function Img({ photo, sizes, className, priority, fill, alt, position }: Props) {
  const p = typeof photo === "string" ? photos[photo] : photo;
  if (fill) {
    return (
      <Image
        src={p.src}
        alt={alt ?? p.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${className ?? ""}`}
        style={position ? { objectPosition: position } : undefined}
      />
    );
  }
  return (
    <Image
      src={p.src}
      alt={alt ?? p.alt}
      width={p.width}
      height={p.height}
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );
}
