interface BrandMarkProps {
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md';
  showWordmark?: boolean;
}

export function ArchEmblem({
  tone = 'dark',
  className = 'w-7 h-7',
}: {
  tone?: 'dark' | 'light';
  className?: string;
}) {
  const outerStroke = tone === 'dark' ? '#30242B' : '#F1E9E0';
  const innerStroke = '#A88C62';

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M7 31V15C7 8.925 11.925 4 18 4C24.075 4 29 8.925 29 15V31"
        stroke={outerStroke}
        strokeWidth="1.5"
      />
      <path
        d="M12.5 31V17.5C12.5 14.462 14.962 12 18 12C21.038 12 23.5 14.462 23.5 17.5V31"
        stroke={innerStroke}
        strokeWidth="1.35"
      />
      <line x1="4" y1="31" x2="32" y2="31" stroke={outerStroke} strokeWidth="1.25" />
    </svg>
  );
}

export function BrandMark({ tone = 'dark', size = 'md', showWordmark = true }: BrandMarkProps) {
  const textColor = tone === 'dark' ? 'text-[#30242B]' : 'text-[#F1E9E0]';
  const emblemSize = size === 'sm' ? 'w-6 h-6' : 'w-7 h-7';
  const wordSize = size === 'sm' ? 'text-xl' : 'text-2xl';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${textColor}`}>
      <ArchEmblem tone={tone} className={emblemSize} />
      {showWordmark && (
        <span className={`font-display ${wordSize} tracking-[0.14em] font-medium leading-none`}>
          NŌLEVA
        </span>
      )}
    </span>
  );
}
