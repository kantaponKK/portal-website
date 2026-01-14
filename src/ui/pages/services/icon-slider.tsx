"use client";

import { Box, IconButton } from "@mui/material";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface SearchOption {
  id: number;
  icon: string; // image path
  label: string;
  labelT: string;
  url: string;
}

interface IconSliderProps {
  options: SearchOption[];
  onSelect?: (selected: SearchOption) => void;
  value: SearchOption | null;
}
export default function IconSlider({
  options,
  onSelect,
  value,
}: IconSliderProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const selectedId = value?.id ?? null;

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const scrollAmount = 200;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  const handleSelect = (index: number) => {
    const selected = options[index];
    onSelect?.(selected);

    // Optional: Scroll the selected item into view
    const container = scrollRef.current;
    const el = itemRefs.current[index];
    if (container && el) {
      const containerLeft = container.getBoundingClientRect().left;
      const elLeft = el.getBoundingClientRect().left;
      const offset = elLeft - containerLeft;

      container.scrollBy({
        left: offset,
        behavior: "smooth",
      });
    }
  };

  // inside IconSlider component

  useEffect(() => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;

    const selectedIndex = options.findIndex((opt) => opt.id === selectedId);
    if (selectedIndex === -1) return;

    const selectedEl = itemRefs.current[selectedIndex];
    if (!selectedEl) return;

    const containerRect = container.getBoundingClientRect();
    const selectedRect = selectedEl.getBoundingClientRect();

    // Check if selected item is out of view on the left
    if (selectedRect.left < containerRect.left) {
      container.scrollBy({
        left: selectedRect.left - containerRect.left - 8, // 8px padding for some breathing room
        behavior: "smooth",
      });
    }
    // Check if selected item is out of view on the right
    else if (selectedRect.right > containerRect.right) {
      container.scrollBy({
        left: selectedRect.right - containerRect.right + 8, // 8px padding for some breathing room
        behavior: "smooth",
      });
    }
  }, [selectedId, options]);

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1,
        backgroundColor: "#2B215C",
        p: "4px",
        borderRadius: "16px",
        maxHeight: "clamp(56px, 4vw, 80px)",
      }}
    >
      <IconButton onClick={() => scroll("left")}>
        <ArrowBackIosIcon sx={{ color: "white" }} />
      </IconButton>

      <Box
        ref={scrollRef}
        sx={{
          display: "flex",
          overflowX: "auto",
          gap: 2,
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": { display: "none" },
          scrollBehavior: "smooth",
          p: 1,
          maxWidth: "80vw",
        }}
      >
        {options.map((item, index) => (
          <Box
            key={item.id}
            ref={(el: HTMLDivElement | null) => {
              itemRefs.current[index] = el;
            }}
            onClick={() => handleSelect(index)} // <-- add click handler here
            sx={{
              minWidth: "clamp(36px, 3vw, 60px)",
              minHeight: "clamp(36px, 3vw, 60px)",
              position: "relative",
              border: "4px solid",
              borderColor: selectedId === item.id ? "#B703FE" : "transparent",
              borderRadius: "50%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexShrink: 0,
              cursor: "pointer",
              color: selectedId === item.id ? "white" : "inherit",
              transition: "0.2s",
              "&:hover": {
                borderColor: "rgba(183, 3, 254, 0.6)", // B703FE with 50% opacity
              },
            }}
          >
            <Image
              src={item.icon}
              alt={item.label}
              fill
              style={{
                objectFit: "contain",
                // width: "clamp(36px, 4vw, 56px)",
                // height: "clamp(36px, 4vw, 56px)",
              }}
            />
          </Box>
        ))}
      </Box>

      <IconButton onClick={() => scroll("right")}>
        <ArrowForwardIosIcon sx={{ color: "white" }} />
      </IconButton>
    </Box>
  );
}
