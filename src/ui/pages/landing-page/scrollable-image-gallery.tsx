"use client";

import { Box, IconButton } from "@mui/material";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";
import { motion } from "framer-motion";
import { useRef, useState, useEffect } from "react";

interface ScrollableImageGalleryProps {
  images: string[];
}

export default function ScrollableImageGallery({
  images,
}: ScrollableImageGalleryProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [imageWidth, setImageWidth] = useState(0);
  const [scrollIndex, setScrollIndex] = useState(0);
  const [showArrows, setShowArrows] = useState(false);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (el) {
      setShowArrows(el.scrollWidth > el.clientWidth);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, []);

  useEffect(() => {
    if (imageRef.current) {
      const gap = 16; // match sx={{ gap: 2 }}
      setImageWidth(imageRef.current.offsetWidth + gap);
    }
  }, [scrollRef.current, imageRef.current]);

  const scrollToIndex = (index: number) => {
    const el = scrollRef.current;
    if (el && imageWidth > 0) {
      const centerOffset =
        index * imageWidth - el.clientWidth / 2 + imageWidth / 2;
      el.scrollTo({ left: centerOffset, behavior: "smooth" });
      setScrollIndex(index);
    }
  };

  const handleNext = () => {
    if (scrollIndex < images.length - 1) {
      scrollToIndex(scrollIndex + 1);
    }
  };

  const handleBack = () => {
    if (scrollIndex > 0) {
      scrollToIndex(scrollIndex - 1);
    }
  };

  return (
    <Box width="100%" overflow="hidden">
      <Box position="relative" display="flex" alignItems="center">
        {showArrows && scrollIndex !== 0 && (
          <IconButton
            onClick={handleBack}
            sx={{
              position: "absolute",
              left: 0,
              zIndex: 1,
              backgroundColor: "rgba(0,0,0,0.7)",
              mx: 8,
              width: 64, // Increase width
              height: 64, // Increase height
              color: "white",
              boxShadow: "0 0 10px 2px rgba(156, 39, 176, 0.8)", // purple glow shadow
              "&:hover": {
                backgroundColor: "rgba(0,0,0,0.9)",
                boxShadow: "0 0 12px 4px rgba(156, 39, 176, 1)", // stronger glow on hover
              },
            }}
          >
            <ChevronLeft
              sx={{
                width: 48, // Increase width
                height: 48,
              }}
            />
          </IconButton>
        )}

        <Box
          ref={scrollRef}
          display="flex"
          alignItems="center"
          sx={{
            gap: 4,
            px: showArrows ? 5 : 0,
            overflow: "hidden",
            scrollBehavior: "smooth",
          }}
        >
          {images.map((src, i) => (
            <motion.img
              key={i}
              ref={i === 0 ? imageRef : undefined}
              src={src}
              alt={`Image ${i}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: scrollIndex === i ? 1 : 0.5,
                y: 0,
                scale: scrollIndex === i ? 1.1 : 0.9,
                // height: scrollIndex === i ? 240 : 180,
              }}
              transition={{ duration: 0.4 }}
              style={{
                borderRadius: 16,
                flex: "0 0 auto",
                objectFit: "cover",
                cursor: "pointer",
                height: scrollIndex === i ? 280 : 200, // consistent base height
                margin: 8, // add margin to allow space for scale
              }}
              onClick={() => scrollToIndex(i)}
            />
          ))}
        </Box>

        {showArrows && scrollIndex < images.length - 1 && (
          <IconButton
            onClick={handleNext}
            sx={{
              position: "absolute",
              right: 0,
              zIndex: 1,
              mx: 8,
              width: 64,
              height: 64,
              backgroundColor: "rgba(0,0,0,0.7)",
              color: "white",
              boxShadow: "0 0 10px 2px rgba(156, 39, 176, 0.8)", // purple glow shadow
              "&:hover": {
                backgroundColor: "rgba(0,0,0,0.9)",
                boxShadow: "0 0 12px 4px rgba(156, 39, 176, 1)", // stronger glow on hover
              },
            }}
          >
            <ChevronRight
              sx={{
                width: 48,
                height: 48,
              }}
            />
          </IconButton>
        )}
      </Box>

      {/* Dots Indicator */}
      <Box
        mt={4}
        mb={4}
        display="flex"
        justifyContent="center"
        alignItems="center"
        gap={1}
      >
        {images.map((_, i) => (
          <Box
            key={i}
            onClick={() => scrollToIndex(i)}
            sx={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              cursor: "pointer",
              backgroundColor: scrollIndex === i ? "#EFC5FF" : "grey.400",
              transition: "all 0.3s ease",
              transform: scrollIndex === i ? "scale(1.4)" : "scale(1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          />
        ))}
      </Box>
    </Box>
  );
}
