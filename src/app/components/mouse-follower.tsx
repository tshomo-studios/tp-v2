"use client";

import { useEffect, useRef } from "react";

export default function MouseFollower() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = ref.current;
    if (!dot || window.matchMedia("(pointer: coarse)").matches) return;

    let targetX = -20;
    let targetY = -20;
    let x = targetX;
    let y = targetY;
    let frame = 0;

    const render = () => {
      x += (targetX - x) * 0.18;
      y += (targetY - y) * 0.18;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame = requestAnimationFrame(render);
    };

    const move = (event: MouseEvent) => {
      targetX = event.clientX - 7;
      targetY = event.clientY - 7;
      dot.dataset.visible = "true";
    };

    window.addEventListener("mousemove", move);
    frame = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={ref} className="mouse-follower" aria-hidden="true" />;
}
