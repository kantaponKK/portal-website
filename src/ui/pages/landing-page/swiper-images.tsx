"use client";

import { Box } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./swiper-image-style.css";
import { useRouter } from "@/i18n/navigation";
import { useEffect, useRef } from "react";
import { Swiper as SwiperCore } from "swiper/types";

interface SwiperImagesProps {
  images: {
    url: Parameters<ReturnType<typeof useRouter>["push"]>[0];
    src: string;
  }[];
}

export default function SwiperImages({ images }: SwiperImagesProps) {
  const router = useRouter();
  // const centerIndex = Math.floor(images.length / 2);
  const swiperRef = useRef<SwiperCore | null>(null);

  // useEffect(() => {
  //   if (swiperRef.current) {
  //     swiperRef.current.slideTo(centerIndex, 0);
  //   }
  // }, [centerIndex]);

  return (
    <Box width="100%" overflow="hidden">
      <Swiper
        modules={[Navigation, Autoplay ]}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        navigation={{
          nextEl: ".custom-next2",
          prevEl: ".custom-prev2",
        }}
        pagination={{ clickable: true }}
        autoplay={{
          delay: 4000, // time between slides in ms (3 seconds)
        }}
        loop={true}
        spaceBetween={32}
        slidesPerView="auto"
        // centeredSlides
        // initialSlide={0}
        style={{ paddingBottom: 64 }}
      >
        <div className="custom-prev2 swiper-button-prev" />
        <div className="custom-next2 swiper-button-next" />
        {images.map((image, i) => (
          <SwiperSlide
            key={i}
            style={{
              width: "auto",
              maxWidth: 480,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Box
              onClick={() => router.push(image.url)}
              sx={{
                borderRadius: 2,
                overflow: "hidden",
                height: 280,
                width: "100%",
                position: "relative",
                boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
              }}
            >
              <img
                src={image.src}
                alt={`Image ${i}`}
                style={{
                  borderRadius: 16,
                  height: 280,
                  width: "100%",
                  objectFit: "cover",
                  cursor: "pointer",
                }}
              />
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
}
