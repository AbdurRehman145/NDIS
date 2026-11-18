import photos from "@/content/photos.json";
import styles from "./Photo.module.css";

export type PhotoId =
  | "support-coordinator"
  | "plan-manager"
  | "allied-health"
  | "support-work"
  | "time-together"
  | "team-meeting"
  | "workspace"
  | "headset";

type Props = {
  id: PhotoId;
  /** Which width the photo shows at, so the browser picks the right file. */
  sizes: string;
  /** First-screen photos load straight away; the rest wait until scrolled to. */
  priority?: boolean;
  /** Crop to another shape in CSS, for example "16 / 9". */
  ratio?: string;
  /** Offset colour frame behind the photo, using a tile colour (1 to 4). */
  frame?: 1 | 2 | 3 | 4;
  className?: string;
};

/** Stock photo from public/images, made by `npm run images`. */
export function Photo({ id, sizes, priority = false, ratio, frame, className }: Props) {
  const p = photos.find((x) => x.id === id);
  if (!p) throw new Error(`Unknown photo: ${id}`);
  const [rw, rh] = p.ratio;
  const src = (w: number) => `/images/${id}-${w}.webp`;

  return (
    <div
      className={[styles.wrap, className].filter(Boolean).join(" ")}
      data-frame={frame}
      style={ratio ? ({ "--ratio": ratio, "--focus": p.focus } as React.CSSProperties) : undefined}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, files are pre-optimised */}
      <img
        className={styles.img}
        src={src(1024)}
        srcSet={`${src(640)} 640w, ${src(1024)} 1024w, ${src(1600)} 1600w`}
        sizes={sizes}
        width={1600}
        height={Math.round((1600 * rh) / rw)}
        alt={p.alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
      />
    </div>
  );
}
