"use client";

import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";

const getRandomPosition = () => {
  if (typeof window === "undefined") return { x: 0, y: 0 };

  return {
    x: Math.random() * window.innerWidth - 100,
    y: Math.random() * window.innerHeight - 100,
  };
};

const getRandomSize = () => Math.random() * 120 + 60;
const getRandomColor = () => {
  const colors = [
    "rgba(135,80,247,0.25)", // main purple
    "rgba(168,85,247,0.2)",
    "rgba(192,132,252,0.2)",
  ];
  return colors[Math.floor(Math.random() * colors.length)];
};

const FloatingBubble = () => {
  const controls = useAnimation();

  const move = async () => {
    while (true) {
      const newPos = getRandomPosition();

      await controls.start({
        x: newPos.x,
        y: newPos.y,
        scale: [1, 1.1, 0.95, 1],
        transition: {
          duration: 6 + Math.random() * 6, // slower = smoother
          ease: "easeInOut",
        },
      });
    }
  };

  useEffect(() => {
    move();
  }, []);

  const size = getRandomSize();
  const color = getRandomColor();

  return (
    <motion.div
      className="fixed top-0 left-0 rounded-full pointer-events-none -z-10"
      style={{
        width: size,
        height: size,
        background: color,
        filter: "blur(40px)", // 🔥 soft glow
        opacity: 0.6,
      }}
      animate={controls}
    />
  );
};

export default function RiotBubbles({ count = 8 }) {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-300">
      {Array.from({ length: count }).map((_, i) => (
        <FloatingBubble key={i} />
      ))}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(135,80,247,0.08),transparent_70%)]" />
    </div>
  );
}