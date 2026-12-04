import { useEffect, useRef, useState } from "react";

// Measures the width of an element and updates it when the element is resized
// (a rotated phone, a resized window). Returns [ref, width]. The width is 0
// until the first measurement.
export default function useElementWidth() {
  const ref = useRef(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.round(entry.contentRect.width));
    });

    observer.observe(element);

    // Stops watching when the element leaves the page.
    return () => observer.disconnect();
  }, []);

  return [ref, width];
}
