import Image from "next/image";
import type { Picture } from "@/content/types";

/** Affiche le visuel d'un projet, ou un emplacement neutre s'il n'est pas encore fourni. */
export function Visual({ image, name, pending, sizes }: { image: Picture | null; name: string; pending: string; sizes: string }) {
  if (image) {
    return <Image className="visual" src={image.src} alt={image.alt} width={image.width} height={image.height} sizes={sizes} />;
  }
  return (
    <div className="visual visual-pending" aria-hidden="true">
      <span>{name}</span>
      <small>{pending}</small>
    </div>
  );
}
