// file: @/ui/components/powerbi-frame.tsx
import { Box } from "@mui/material";
import React from "react";

interface DashboardProps {
  url: string;
  size?: "small" | "medium" | "large";
}

const Dashboard: React.FC<DashboardProps> = ({ url, size = "small" }) => {
  let height = {
    xs: "40vh",
    sm: "50vh",
    md: "60vh",
    lg: "75vh",
    xl: "90vh",
  };
  if (size === "medium") {
    height = {
      xs: "60vh",
      sm: "70vh",
      md: "80vh",
      lg: "90vh",
      xl: "100vh",
    };
  } else if (size === "large") {
    height = {
      xs: "100vh",
      sm: "100vh",
      md: "100vh",
      lg: "100vh",
      xl: "100vh",
    };
  }

  return (
    // <Box
    //   sx={{
    //     backgroundColor: "rgba(43, 33, 92, 0.2)",
    //     padding: { xs: "2px", sm: "6px", md: "12px", lg: "20px" },
    //     borderRadius: "8px",
    //     // height: {xs: "30vh", sm: "40vh", md: "55vh", lg: "75vh", xl:"90vh"}, // 90% of viewport height
    //   }}
    // >
    //   <Box
    //     sx={{
    //       // position: "relative",
    //       // width: "100%",
    //       // height: "100%",
    //     }}
    //   >
    //     <iframe
    //       src={url}
    //       style={{
    //         // position: "absolute",
    //         top: 0,
    //         left: 0,
    //         width: "100%",
    //         height: "100%",
    //         border: "none",
    //       }}
    //       allowFullScreen
    //     />
    //   </Box>
    // </Box>
    <Box
      sx={
        {
          // backgroundColor: "rgba(43, 33, 92, 0.2)",
          // padding: { xs: "2px", sm: "6px", md: "12px", lg: "20px" },
          // borderRadius: "8px",
        }
      }
    >
      <Box
        sx={{
          width: "100%",
          height: height,
        }}
      >
        <iframe
          src={url}
          style={{
            width: "100%",
            height: "100%",
            border: "none",
          }}
          allowFullScreen
        />
      </Box>
    </Box>
  );
};

export default Dashboard;
