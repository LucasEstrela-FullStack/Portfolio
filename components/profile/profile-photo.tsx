import Image from "next/image";

export function ProfilePhoto({
  size = 144,
  decorative = false,
  aboveFold = false,
  alt = "Retrato de Lucas Estrela",
}: {
  size?: number;
  decorative?: boolean;
  aboveFold?: boolean;
  alt?: string;
}) {
  return (
    <Image
      src="/images/lucas-estrela.jpg"
      alt={decorative ? "" : alt}
      width={size}
      height={size}
      sizes={`${size}px`}
      className="profile-photo"
      {...(aboveFold ? { loading: "eager", fetchPriority: "high" } : {})}
    />
  );
}
