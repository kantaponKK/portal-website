import React, { useEffect, useState } from "react";
import LinearButton from "./linear-button";
import Grid from "@mui/material/Grid2";
import { keyframes } from "@emotion/react";

interface ButtonGroupProps {
  buttons: { 
    label: string; 
    onClick: () => void; 
    icon: any; 
  }[];
}

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const ButtonGroup: React.FC<ButtonGroupProps> = ({ buttons }) => {
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      // Scroll Y position
      const scrollTop = window.scrollY;

      // Fade out starting at 0px scroll, fully invisible at 300px scroll
      const newOpacity = Math.max(1 - scrollTop / 600, 0);
      setOpacity(newOpacity);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Grid
      container
      rowSpacing={3}
      sx={{
        width: "82%",
        margin: "0 auto",
        opacity, // bind opacity state here
        transition: "opacity 0.3s ease-out",
        pb: 4,
        zIndex: 10, // Ensure it appears above other content
      }}
    >
      {buttons.map((button, index) => (
        <Grid
          key={'button' + index}
          size={{ xs: 12, sm: 12, md: 6, lg: 6, xl: 4 }}
          sx={{
            px: { xs: 1, sm: 10, md: 1, lg: 4, xl: 1 },
            minWidth: 200,
            boxSizing: "border-box",
            display: "flex",
            justifyContent: "center",
            animation: `${fadeInUp} 0.6s ease-out forwards`,
            animationDelay: `${1 + index * 0.2}s`,
            animationFillMode: "forwards", // ✅ persist final state
            opacity: 0, // initial hidden (fadeInUp handles showing)
          }}
        >
          <LinearButton onClick={button.onClick} label={button.label} icon={button.icon} />
        </Grid>
      ))}
    </Grid>
  );
};

export default ButtonGroup;
