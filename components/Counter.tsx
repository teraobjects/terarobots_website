'use client';

import { useEffect, useRef, useState } from 'react';

interface CounterProps {
  target: number;
  suffix?: string;
  className?: string;
}

export default function Counter({
  target,
  suffix = '',
  className,
}: CounterProps) {
  const [displayValue, setDisplayValue] = useState(
    `${target.toLocaleString()}${suffix}`
  );
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            let count = 0;
            const duration = 1000;
            const stepTime = 20;
            const totalSteps = duration / stepTime;
            const stepVal = target / totalSteps;

            const timer = setInterval(() => {
              count += stepVal;
              if (count >= target) {
                setDisplayValue(`${Math.round(target).toLocaleString()}${suffix}`);
                clearInterval(timer);
              } else {
                setDisplayValue(`${Math.round(count).toLocaleString()}${suffix}`);
              }
            }, stepTime);

            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, suffix]);

  return (
    <div ref={ref} className={className}>
      {displayValue}
    </div>
  );
}
