import { useEffect, useRef, useState } from "react";

export default function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShow(entry.isIntersecting || entry.boundingClientRect.top < 0);
      },
      { rootMargin: "0px 0px -100px 0px" },
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const visible = show || reduceMotion;

  return (
    <div ref={ref}>
      <div
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "none" : "translateY(100px)",
          transition: reduceMotion
            ? "none"
            : `opacity .8s ease ${delay}ms, transform .8s ease ${delay}ms`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
