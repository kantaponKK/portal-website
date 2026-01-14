import React from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  ListItem,
  List,
  ListItemText,
  Skeleton,
} from "@mui/material";
import { motion } from "framer-motion";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { useTranslations } from "next-intl";
import LinearButton from "../landing-page/linear-button";

interface DashboardCardProps {
  title: string;
  url: string;
  forwardedRef?: React.Ref<HTMLDivElement>;
  loading?: boolean;
  onClick?: () => void;
}

const DashboardCard: React.FC<DashboardCardProps> = ({
  title,
  url,
  forwardedRef,
  loading = false,
  onClick = () => { },
}) => {
  const t = useTranslations();
  return (
    <Card
      ref={forwardedRef}
      component={motion.div}
      whileHover={{ scale: 1.04 }}
      onClick={onClick}
      whileTap={{ scale: 1.02 }}
      sx={{
        borderRadius: "16px",
        backgroundColor: "rgba(255, 255, 255, 0.08)",
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "flex-start", // Aligns content to top
        // flexDirection: { xs: "column", md: "row" },
        py: 2,
        px: 1,
        boxShadow: 3,
        cursor: "pointer",
      }}
    >
      {/* Left Part */}
      <Box
        sx={{
          width: { xs: "100%", sm: "100%" },
          display: "flex",
          flexDirection: "column",
          // justifyContent: "center",
          justifyContent: "flex-start",
          position: "relative",
          flex: 1,
          py: 1.5,
        }}
      >
        {loading ? (
          <Skeleton width="60%" height={56} sx={{ mb: 1 }} />
        ) : (
          <LinearButton
            label={title || ""}
            onClick={() => { }}
            size="small"
            fullWidth={false}
            isMultipleLine={true}
          />
        )}
        {/* <Typography variant="h5" color="white" gutterBottom>
          {title}
        </Typography> */}
        <CardContent sx={{ paddingBottom: 4, height: "100%", flex: 1 }}>
          <Box
            sx={{
              display: "flex",
              width: { xs: "100%", sm: "100%" },
              height: "100%",
              // display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: 1,
            }}
          >
            {loading ? (
              <Skeleton variant="rectangular" width={160} sx={{ height: { xs: 200, sm: 300 } }}/>
            ) : (
              <Box
                component="iframe"
                src={url}
                sx={{
                  border: "none",
                  borderRadius: "16px",
                  width: "100%",
                  height: { xs: 200, sm: 300 }, 
                }}
                allow="fullscreen; geolocation; accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
                loading="lazy"
              />
            )}
          </Box>
        </CardContent>
      </Box>

      {/* Right Part */}

    </Card>
  );
};

export default DashboardCard;
