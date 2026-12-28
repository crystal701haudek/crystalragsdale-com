import type { PhotoSlot as PhotoSlotConfig } from "@/lib/site-config";

type Props = {
  photo: PhotoSlotConfig;
  className?: string;
  imgClassName?: string;
  wide?: boolean;
  tall?: boolean;
};

export function PhotoSlot({ photo, className = "", imgClassName = "", wide = false, tall = false }: Props) {
  const classes = ["photo-slot", wide ? "wide" : "", tall ? "tall" : "", className].filter(Boolean).join(" ");
  if (photo.src) {
    return (
      <div className={classes}>
        <img
          src={photo.src}
          alt={photo.alt}
          className={imgClassName}
          style={photo.position ? { objectPosition: photo.position } : undefined}
        />
      </div>
    );
  }
  return <div className={`${classes} empty`} aria-hidden="true" />;
}
