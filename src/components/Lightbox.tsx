import { Modal } from "./Modal";

export type LightboxImage = { src: string; alt: string; width: number; height: number; caption: string };

// Image viewer: scale 0.9 → 1 + fade over 0.35s; Esc, backdrop or X closes it.
export function Lightbox({ image, onClose }: { image: LightboxImage | null; onClose: () => void }) {
  return (
    <Modal open={image !== null} onClose={onClose} title={image?.caption ?? "Image"} duration={0.35}>
      {image ? (
        <figure className="overflow-hidden rounded-soft bg-surface-2 shadow-lift">
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            className="block h-auto max-h-[78vh] w-auto max-w-full"
          />
          <figcaption className="px-5 py-3 text-sm text-muted-foreground">{image.caption}</figcaption>
        </figure>
      ) : null}
    </Modal>
  );
}
