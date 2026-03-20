import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

export interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  image?: string;
  imageAlt?: string;
}

export default function Card({
  children,
  className = '',
  hover = false,
  image,
  imageAlt = '',
}: CardProps) {
  const Component = hover ? motion.div : 'div';

  const hoverProps = hover
    ? {
        whileHover: {
          scale: 1.03,
          boxShadow: '0 0 20px rgba(212, 175, 55, 0.3)',
        },
        transition: { type: "spring" as const, stiffness: 300, damping: 20 },
      }
    : {};

  return (
    <Component
      className={`bg-[#242424] rounded-2xl overflow-hidden ${className}`}
      {...hoverProps}
    >
      {image && (
        <div className="w-full overflow-hidden">
          <img
            src={image}
            alt={imageAlt}
            className="w-full h-auto object-cover"
          />
        </div>
      )}
      {children}
    </Component>
  );
}
