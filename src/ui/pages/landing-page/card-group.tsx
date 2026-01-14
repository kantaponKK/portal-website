"use client";

import React, { useRef } from "react";
import { Box, IconButton, useTheme, useMediaQuery, Grid, Grid2 } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import TransparentCard from "./transparent-card";
import { useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { CardData, generateCardsData } from "@/lib/constants/information-suggestion";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const CardGroup: React.FC = () => {
  const router = useRouter();
  const t = useTranslations("InformationSuggestion");
  const cardsData: CardData[] = generateCardsData({ t, router });

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box sx={{ position: "relative", width: "100%", px: 2, py: 4,   ".swiper-pagination": {
      position: "absolute",
      bottom: 8,
      left: "50%",
      transform: "translateX(-50%)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      width: "auto",
      zIndex: 10,
      gap: "8px",
    },}}>
      {/* Navigation Arrows */}
      <div className="custom-prev swiper-button-prev" />
      <div className="custom-next swiper-button-next" />

      <Swiper
        modules={[Navigation, Autoplay]}
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        pagination={{ clickable: true }}
        spaceBetween={isMobile ? 12 : 36}
        slidesPerView="auto"
        initialSlide={4}
        autoplay={{
          delay: 3000,         // time between slides in ms (3 seconds)
          disableOnInteraction: false, // continue autoplay even after user interaction
        }}
        loop={true}
        style={{ paddingBottom: "4rem", paddingTop: "1rem" }}
      >
        {cardsData.map(
          (
            { imageUrl, title, number, unit, buttonLabel, onButtonClick },
            index
          ) => (
            <SwiperSlide key={`TransparentCard-${index}`} style={{ width: `280px` }}>
              <Grid2 display="flex" justifyContent="center">
                <TransparentCard
                  imageUrl={imageUrl}
                  title={title}
                  number={number}
                  unit={unit}
                  buttonLabel={buttonLabel}
                  onButtonClick={onButtonClick}
                />
              </Grid2>
            </SwiperSlide>
          )
        )}
      </Swiper>
    </Box>
  );
};

export default CardGroup;
