import type { ReactNode } from 'react';

export interface MarqueeProps {
  items?: string[];
  children?: ReactNode;
  speed?: number;
  className?: string;
}

export default function Marquee({
  items,
  children,
  speed = 30,
  className = '',
}: MarqueeProps) {
  const renderContent = () => {
    if (items && items.length > 0) {
      return items.map((item, i) => (
        <span key={i} className="flex items-center gap-6 whitespace-nowrap">
          <span className="text-white/80 text-sm font-medium uppercase tracking-widest">
            {item}
          </span>
          <span className="text-[#D4AF37] text-xs">&#9670;</span>
        </span>
      ));
    }
    return children;
  };

  return (
    <div
      className={`bg-[#0A0A0A] border-y border-[#D4AF37]/10 py-3 overflow-hidden ${className}`}
    >
      <div
        className="flex gap-6 animate-marquee"
        style={
          {
            '--marquee-speed': `${speed}s`,
          } as React.CSSProperties
        }
      >
        {/* First copy */}
        <div className="flex gap-6 shrink-0">{renderContent()}</div>
        {/* Duplicate for seamless loop */}
        <div className="flex gap-6 shrink-0" aria-hidden>
          {renderContent()}
        </div>
      </div>

      <style>{`
        @keyframes marquee-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee-scroll var(--marquee-speed, 30s) linear infinite;
        }
      `}</style>
    </div>
  );
}
