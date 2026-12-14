import Image from "next/image";

// The Aquarius Solutions brand mark: a pearl Uranus with its Doctor Fate blue
// ring, a gold moon and the Cosmobio Aquarius sign. The artwork lives in
// public/brand. The header uses the small-size variant, whose ring and moon
// are drawn heavier so they still read at 40 px.

type BrandMarkProps = {
  className?: string;
  /** Rendered width and height in pixels. */
  size?: number;
  /** Load it before the rest of the page (true for the header). */
  priority?: boolean;
};

export function BrandMark({
  className,
  size = 40,
  priority = false,
}: BrandMarkProps) {
  return (
    <Image
      src="/brand/aquarius-mark-small.svg"
      alt=""
      aria-hidden
      width={size}
      height={size}
      priority={priority}
      className={className}
    />
  );
}
