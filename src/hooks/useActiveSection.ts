"use client";
import { useState, useEffect, useRef } from "react";

export function useActiveSection(sections: string[]) {
  const [active, setActive] = useState(sections[0]);
  // Fix: Use a ref to avoid infinite re-renders caused by new array reference each render
  const sectionsRef = useRef(sections);

  useEffect(() => {
    sectionsRef.current = sections;
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { threshold: 0.3 }
    );
    sectionsRef.current.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Fix: empty deps — use ref to access latest sections without re-running

  return active;
}
