import Image from 'next/image';
import Link from 'next/link';
import { STUDIO_BRAND } from '@/data/landing';

interface BrandLogoProps {
  priority?: boolean;
  onClick?: () => void;
  className?: string;
}

export default function BrandLogo({
  priority = false,
  onClick,
  className = 'h-9',
}: BrandLogoProps) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className="inline-flex shrink-0 items-center no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
      aria-label={`${STUDIO_BRAND.name} home`}
    >
      <Image
        src={STUDIO_BRAND.logoSrc}
        alt={STUDIO_BRAND.name}
        width={172}
        height={38}
        priority={priority}
        className={`${className} w-auto shrink-0 object-contain`}
      />
    </Link>
  );
}
