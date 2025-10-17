import { useState, useEffect, useRef } from 'react';

export const useTime = (): Date => {
  const [time, setTime] = useState(new Date());
  // Fix: The useRef hook requires an initial value. Initializing with `null` is standard practice for refs that get their value later.
  const animationFrameId = useRef<number | null>(null);

  useEffect(() => {
    const update = () => {
      setTime(new Date());
      animationFrameId.current = requestAnimationFrame(update);
    };
    animationFrameId.current = requestAnimationFrame(update);

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, []);

  return time;
};
