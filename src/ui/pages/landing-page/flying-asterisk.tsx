import React, { useEffect, useRef } from "react";
import { motion, useMotionValue, useAnimation } from "framer-motion";

const FlyingAsterisk: React.FC = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const controls = useAnimation();

  const rotationRef = useRef(0);
  const isSpinningRef = useRef(true);
  const spinIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const isClickAllowedRef = useRef(true);
  const rafRef = useRef<number | null>(null);

  const isMountedRef = useRef(true);

  // Floating animation with requestAnimationFrame
  useEffect(() => {
    let frame = 0;
    const animate = () => {
      x.set(Math.sin(frame / 100) * 5);
      y.set(Math.cos(frame / 120) * 4);
      frame++;
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [x, y]);

  const spin = async () => {
    if (!isSpinningRef.current || !isMountedRef.current) return;

    const from = rotationRef.current;
    const to = from + 360;
    rotationRef.current = to;

    await controls.start({
      rotate: [from, to],
      transition: {
        duration: 2,
        ease: "linear",
      },
    });

    if (isSpinningRef.current && isMountedRef.current) {
      spin();
    }
  };

  const stop = async () => {
    isSpinningRef.current = false;

    const from = rotationRef.current;
    const to = from + 360;
    rotationRef.current = to;

    if (!isMountedRef.current) return;
    
    await controls.start({
      rotate: [from, to],
      transition: {
        duration: 2,
        ease: "easeInOut",
      },
    });
  };

  // useEffect(() => {
  //   isMountedRef.current = true;
  
  //   const startSpinLoop = async () => {
  //     if (!isMountedRef.current) return;
  //     isSpinningRef.current = true;
  //     await spin();
  
  //     spinIntervalRef.current = setInterval(() => {
  //       if (isSpinningRef.current) {
  //         stop();
  //       } else {
  //         isSpinningRef.current = true;
  //         spin();
  //       }
  //     }, 6000);
  //   };
  
  //   startSpinLoop();
  
  //   return () => {
  //     isMountedRef.current = false;
  //     if (spinIntervalRef.current) clearInterval(spinIntervalRef.current);
  //     if (rafRef.current) cancelAnimationFrame(rafRef.current);
  //   };
  // }, [controls]);

  // On click: fast spin
  const handleClick = async () => {
    // if (!isClickAllowedRef.current) return;

    // isClickAllowedRef.current = false;
    // isSpinningRef.current = false;
    // if (spinIntervalRef.current) clearInterval(spinIntervalRef.current);

    // // Sync current rotation
    // await controls.set({ rotate: rotationRef.current });

    // const from = rotationRef.current;
    // const to = from + 360 * 1.5;
    // rotationRef.current = to;

    // await controls.start({
    //   rotate: [from, to],
    //   transition: {
    //     duration: 1,
    //     ease: "easeInOut",
    //   },
    // });

    // // Resume loop
    // isSpinningRef.current = true;
    // spinIntervalRef.current = setInterval(() => {
    //   if (isSpinningRef.current) {
    //     stop();
    //   } else {
    //     isSpinningRef.current = true;
    //     spin();
    //   }
    // }, 6000);
    // spin();

    // setTimeout(() => {
    //   isClickAllowedRef.current = true;
    // }, 500);
  };

  return (
    <motion.img
      src="/images/landing-page/asterisk_star.png"
      alt="Floating asterisk"
      style={{
        position: "absolute",
        zIndex: 2,
        top: "-5%",
        left: "3%",
        width: 240,
        height: 320,
        pointerEvents: "auto",
        x,
        y,
        cursor: "pointer",
      }}
      animate={controls}
      onClick={handleClick}
      onUpdate={(latest) => {
        if (typeof latest.rotate === "number") {
          rotationRef.current = latest.rotate;
        }
      }}
    />
  );
};

export default FlyingAsterisk;
