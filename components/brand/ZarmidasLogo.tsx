import { cn } from '@/lib/utils';

interface ZarmidasLogoProps {
  size?: 'sm' | 'md' | 'lg';
  inverted?: boolean;
  className?: string;
}

export function ZarmidasLogo({
  size = 'md',
  inverted = false,
  className,
}: ZarmidasLogoProps) {
  const iconDims =
    size === 'lg' ? 'h-11 w-11' : size === 'sm' ? 'h-8 w-8' : 'h-9 w-9';
  const textSize =
    size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-lg' : 'text-[22px]';

  return (
    <span
      className={cn(
        'inline-flex items-center gap-3 select-none whitespace-nowrap shrink-0',
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'relative inline-flex flex-col justify-between p-[5px] rounded-xl bg-gradient-to-br from-[#f8e199] via-[#d9a528] to-[#9b6c0e] shadow-[0_6px_18px_-4px_rgba(217,165,40,0.45)] ring-1 ring-inset ring-white/40',
          iconDims
        )}
      >
        <span className="block h-[26%] w-full rounded-full bg-white/95 -skew-x-12 translate-x-0.5 shadow-xs" />
        <span className="block h-[22%] w-[76%] self-center rounded-full bg-[#042119]/90 skew-x-12" />
        <span className="block h-[26%] w-full rounded-full bg-white/95 -skew-x-12 -translate-x-0.5 shadow-xs" />
      </span>
      <span
        className={cn(
          'font-display font-black tracking-tight',
          textSize,
          inverted ? 'text-white' : 'text-[#042119]'
        )}
      >
        زرمیداس
      </span>
    </span>
  );
}
