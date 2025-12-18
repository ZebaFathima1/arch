"use client";

import { useEffect, useRef } from "react";

export default function Cursor() {
  const dot = useRef<HTMLDivElement | null>(null);
  const ring = useRef<HTMLDivElement | null>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const posTrail = useRef({ x: 0, y: 0 });
  const trail = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // detect if current route is playground; only enable trail when on that route
    const isPlayground =
      typeof window !== "undefined" &&
      window.location &&
      window.location.pathname.startsWith("/playground");
    if (isPlayground && document.body)
      document.body.classList.add("playground-active");
    const setTransform = (
      el: HTMLElement | null,
      x: number,
      y: number,
      s = 1,
    ) => {
      if (!el) return;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${s})`;
    };

    const onMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      setTransform(dot.current, e.clientX, e.clientY, 1);
      // dispatch normalized device coordinates for three scenes
      const ndcX = (e.clientX / window.innerWidth) * 2 - 1;
      const ndcY = -(e.clientY / window.innerHeight) * 2 + 1;
      const ev = new CustomEvent("afx-mouse", {
        detail: { ndcX, ndcY, x: e.clientX, y: e.clientY },
      });
      window.dispatchEvent(ev);
    };

    let raf = 0;
    const follow = () => {
      pos.current.x += (mouse.current.x - pos.current.x) * 0.14;
      pos.current.y += (mouse.current.y - pos.current.y) * 0.14;
      setTransform(ring.current, pos.current.x, pos.current.y, 1);
      // trailing blur (lags more) only visible on Playground route
      posTrail.current.x += (mouse.current.x - posTrail.current.x) * 0.06;
      posTrail.current.y += (mouse.current.y - posTrail.current.y) * 0.06;
      setTransform(
        trail.current,
        posTrail.current.x - 6,
        posTrail.current.y - 6,
        1,
      );
      raf = requestAnimationFrame(follow);
    };

    const onDown = () => window.dispatchEvent(new CustomEvent("afx-click"));

    const enter = () => {
      if (ring.current) ring.current.classList.add("cursor-hover");
      if (dot.current) dot.current.classList.add("cursor-hover");
    };
    const leave = () => {
      if (ring.current) ring.current.classList.remove("cursor-hover");
      if (dot.current) dot.current.classList.remove("cursor-hover");
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    document.querySelectorAll("button,a,.interactive").forEach((el) => {
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
    });
    follow();

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      document.querySelectorAll("button,a,.interactive").forEach((el) => {
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mouseleave", leave);
      });
      cancelAnimationFrame(raf);
      if (
        document.body &&
        document.body.classList.contains("playground-active")
      )
        document.body.classList.remove("playground-active");
    };
  }, []);

  return (
    <>
      <div
        ref={trail}
        className="pointer-events-none fixed left-0 top-0 z-20 h-14 w-14 rounded-full cursor-trail"
        style={{
          transform: "translate3d(-9999px,-9999px,0)",
          transition: "opacity .18s,transform .08s",
        }}
      />
      <div
        ref={ring}
        className="pointer-events-none fixed left-0 top-0 z-30 h-8 w-8 rounded-full border border-autofix-cyan/60 shadow-neon-cyan"
        style={{
          transform: "translate3d(-9999px,-9999px,0)",
          transition: "width .12s,height .12s,transform .08s,opacity .12s",
        }}
      />
      <div
        ref={dot}
        className="pointer-events-none fixed left-0 top-0 z-30 h-2 w-2 rounded-full bg-autofix-blue shadow-neon-blue"
        style={{
          transform: "translate3d(-9999px,-9999px,0)",
          transition: "transform .04s",
        }}
      />
    </>
  );
}
