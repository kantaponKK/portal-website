import React, { useEffect } from "react";
import { motion, useMotionValue } from "framer-motion";

const FlyingString: React.FC = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  useEffect(() => {
    let frame = 0;
    const animate = () => {
      x.set(Math.sin(frame / 80) * 15); // horizontal float
      y.set(Math.cos(frame / 100) * 10); // vertical float
      frame++;
      requestAnimationFrame(animate);
    };
    animate();
  }, [x, y]);

  return (
    <motion.img
      src="/images/landing-page/string_star.png"
      alt="Floating image"
      style={{
        position: "absolute",
        zIndex: 2,
        top: "47%",
        left: "72%",
        width: 300,
        height: 300,
        pointerEvents: "auto", // allow clicking
        willChange: "transform",
        x,
        y,
      }}
      whileTap={{
        scaleX: 1.4,
        scaleY: 0.6,
        transition: {
          type: "spring",
          stiffness: 300,
          damping: 10,
        },
      }}
    />
  );
};

export default FlyingString;
