import { Highlight } from './Highlight';

interface SectionTitleProps {
  badge: string;
  titleStart: string;
  titleHighlight: string;
  description: string;
  className?: string;
}

/** Centered section heading of the landing: badge, title with a marked word, and description. */
export function SectionTitle({ badge, titleStart, titleHighlight, description, className = '' }: SectionTitleProps) {
  return (
    <header className={`flex flex-col items-center gap-4 text-center ${className}`}>
      <span className="rounded-full bg-[#1c1c1f] px-3.5 py-1.5 text-[13px] font-medium text-[#d4d4d8]">{badge}</span>
      <h2 className="m-0 text-[clamp(30px,4vw,46px)] font-normal leading-[1.1] tracking-[-0.02em] text-white">
        {titleStart} <Highlight>{titleHighlight}</Highlight>
      </h2>
      <p className="m-0 max-w-[560px] text-base leading-relaxed text-[#a1a1aa]">{description}</p>
    </header>
  );
}
