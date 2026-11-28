import media from "../data/media.json";

const src = (name, w, ext) => `/media/${name}-${w}.${ext}`;
const srcset = (name, widths, ext) => widths.map((w) => `${src(name, w, ext)} ${w}w`).join(", ");

/**
 * Responsive <picture> for an optimized asset (see scripts/optimize-images.mjs).
 * Serves AVIF → WebP → JPEG at the right width, with a blurred placeholder
 * painted as the image background until the real file decodes.
 */
export default function Picture({
  name,
  alt,
  sizes = "100vw",
  priority = false,
  className = "",
  imgClassName = "",
  position,
  ...rest
}) {
  const m = media[name];
  if (!m) throw new Error(`Unknown media "${name}"`);

  if (m.graphic) {
    const w = m.widths.at(-1);
    return (
      <picture className={className}>
        <source type="image/webp" srcSet={srcset(name, m.widths, "webp")} sizes={sizes} />
        <img
          src={src(name, w, "png")}
          alt={alt ?? ""}
          width={m.w}
          height={m.h}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className={imgClassName}
          {...rest}
        />
      </picture>
    );
  }

  const fallbackW = m.jpg.at(-1);
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcset(name, m.widths, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcset(name, m.widths, "webp")} sizes={sizes} />
      <img
        src={src(name, fallbackW, "jpg")}
        srcSet={srcset(name, m.jpg, "jpg")}
        sizes={sizes}
        alt={alt ?? m.alt}
        width={m.w}
        height={m.h}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding={priority ? "sync" : "async"}
        className={imgClassName}
        style={{
          backgroundImage: `url(${m.lqip})`,
          backgroundSize: "cover",
          backgroundPosition: position ?? "center",
          objectPosition: position,
        }}
        {...rest}
      />
    </picture>
  );
}
