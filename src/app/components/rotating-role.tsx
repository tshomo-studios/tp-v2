"use client";

import { useEffect, useState } from "react";

const roles = ["Interior", "Product", "Graphic"];

export default function RotatingRole() {
  const [role, setRole] = useState(roles[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const interval = window.setInterval(() => {
      setRole((current) => roles[(roles.indexOf(current) + 1) % roles.length]);
    }, 2400);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <span className="hero-rotating-role" aria-live="polite">
      {role}
    </span>
  );
}
