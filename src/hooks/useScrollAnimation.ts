import { useInView } from 'react-intersection-observer';
import type { IntersectionOptions } from 'react-intersection-observer';

export interface UseScrollAnimationOptions {
  threshold?: number;
  triggerOnce?: boolean;
  rootMargin?: string;
}

export interface UseScrollAnimationReturn {
  ref: (node?: Element | null) => void;
  inView: boolean;
}

export default function useScrollAnimation(
  options: UseScrollAnimationOptions = {}
): UseScrollAnimationReturn {
  const {
    threshold = 0.2,
    triggerOnce = true,
    rootMargin = '0px',
  } = options;

  const intersectionOptions: IntersectionOptions = {
    threshold,
    triggerOnce,
    rootMargin,
  };

  const { ref, inView } = useInView(intersectionOptions);

  return { ref, inView };
}
