import styles from "./card-artwork.module.css";

type Props = {
  variant?: "noir" | "blanc";
  className?: string;
  compact?: boolean;
};

const artwork = {
  noir: "/brand/card-noir.png",
  blanc: "/brand/card-blanc.png",
} as const;

export default function CardArtwork({ variant = "noir", className = "", compact = false }: Props) {
  const isNoir = variant === "noir";
  const label = isNoir ? "Noir" : "Blanc";

  return (
    <div className={[styles.stage, isNoir ? styles.noir : styles.blanc, compact ? styles.compact : "", className].filter(Boolean).join(" ")}>
      <img
        className={styles.image}
        src={artwork[variant]}
        alt={"Kartu DiTapAja " + label + ": tap NFC atau scan QR untuk membuka Google Review"}
        width={600}
        height={600}
        loading={compact ? "lazy" : "eager"}
        decoding="async"
        draggable={false}
      />
    </div>
  );
}
