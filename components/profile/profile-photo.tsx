import Image from "next/image";

export function ProfilePhoto({
  size = 144,
  decorative = false,
  aboveFold = false,
}: {
  size?: number;
  decorative?: boolean;
  aboveFold?: boolean;
}) {
  return (
    <Image
      src="/images/lucas-estrela.jpg"
      alt={decorative ? "" : "Retrato de Lucas Estrela"}
      width={size}
      height={size}
      sizes={`${size}px`}
      className="profile-photo"
      {...(aboveFold ? { loading: "eager", fetchPriority: "high" } : {})}
    />
  );
}
