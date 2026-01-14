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
  useTheme,
} from "@mui/material";
import { motion } from "framer-motion";
import LinearButton from "./linear-button";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { useTranslations } from "next-intl";
import { useThemeSwitcher } from "@/ui/components/theme/theme-context";
import {
  scaleClamp,
} from "@/lib/utils/typography-utils";

interface ApiCardProps {
  title: string;
  content: string[];
  imageSrc: string;
  forwardedRef?: React.Ref<HTMLDivElement>;
  loading?: boolean;
  onClick?: () => void;
}

const ApiCard: React.FC<ApiCardProps> = ({
  title,
  content,
  imageSrc,
  forwardedRef,
  loading = false,
  onClick = () => { },
}) => {
  const t = useTranslations();
  const theme = useTheme();
  const { currentTheme, accessibilitySettings } = useThemeSwitcher();
  const isNormal = currentTheme === 'normal';
  const boxShadow = isNormal ? `
      0 0 4px 0.5px rgba(255, 255, 255, 0.4),     // outer glow
      inset 0 0 4px 0.5px rgba(255, 255, 255, 0.4) // inner glow
    ` : `
      0 0 4px 0.5px rgba(0, 0, 0, 0.4),     // outer glow
      inset 0 0 4px 0.5px rgba(0, 0, 0, 0.4) // inner glow
    `;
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
          width: { xs: "100%", sm: "50%" },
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
          />
        )}
        {/* <Typography variant="h5" color="white" gutterBottom>
          {title}
        </Typography> */}
        <CardContent sx={{ paddingBottom: 4, height: "100%", flex: 1 }}>
          <List>
            {(loading ? Array.from({ length: 6 }) : content.slice(0, 6))?.map(
              (item, index) => (
                // {content.slice(0, 6).map((item, index) => (
                <ListItem
                  key={index}
                  disableGutters
                  sx={{
                    pl: 0,
                    display: "flex",
                    alignItems: "center",
                    gap: 1, // spacing between icon and text
                    paddingY: "2px",
                  }}
                >
                  <Box
                    sx={{
                      // width: 32, // fixed width
                      // minWidth: 32, // minimum width also
                      // maxWidth: 32, // maximum width
                      // height: 18, // fixed height
                      display: "flex",
                      justifyContent: "center",
                    }}
                  >
                    <Box
                      sx={{
                        width: 14,
                        height: 14,
                        borderRadius: "50%",
                        border: `1px solid ${theme.palette.custom.icon.secondary}`,
                        backgroundColor: "transparent",
                        display: "flex",  
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: boxShadow,
                      }}
                    />
                  </Box>
                  {loading ? (
                    <Skeleton width="70%" height={24} />
                  ) : (
                    <Typography variant="body1_medium" sx={{ fontSize: scaleClamp("clamp(12px, 1vw, 14px)", accessibilitySettings), }}>
                      {item !== null && item !== undefined ? String(item) : ""}
                    </Typography>
                  )}
                </ListItem>
              )
            )}
          </List>
          {content.length > 6 && (
            <Box
              sx={{
                position: "absolute",
                bottom: 8,
                left: 24,
              }}
            >
              {loading ? (
                <Skeleton width={100} height={20} />
              ) : (
                <Typography
                  variant="body2_medium"
                  sx={{
                    fontWeight: 500,
                    fontSize: scaleClamp("clamp(14px, 1vw, 16px)", accessibilitySettings),
                    display: "flex",
                  }}
                >
                  {t("API.viewAll")}
                  <ChevronRightIcon
                    sx={{
                      ml: 0.5,
                      alignSelf: "center",
                      fontSize: scaleClamp("clamp(14px, 1vw, 16px)", accessibilitySettings),
                    }}
                  />
                </Typography>
              )}
            </Box>
          )}
        </CardContent>
      </Box>

      {/* Right Part */}
      <Box
        sx={{
          display: { xs: "none", sm: "flex" },
          width: { xs: "100%", sm: "50%" },
          height: "100%",
          // display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: 1,
        }}
      >
        {loading ? (
          <Skeleton variant="rectangular" width={160} height={120} />
        ) : (
          <motion.img
            src={imageSrc}
            alt={title}
            style={{
              height: "100%",
              // width: "auto",
              objectFit: "cover",
              maxWidth: "100%",
              // maxHeight: "200px",
              borderRadius: "16px",
            }}
          />
        )}
      </Box>
    </Card>
  );
};

export default ApiCard;
