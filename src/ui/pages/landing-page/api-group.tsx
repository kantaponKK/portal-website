import React, { useEffect, useRef, useState } from "react";
import ApiCard from "./api-card";
import { Box, Typography } from "@mui/material";
import Grid from "@mui/material/Grid2";
import { useApiList } from "@/lib/hooks/use-api-list";
import { transformApiList } from "@/lib/utils/converter";
import { useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import {
  scaleClamp,
} from "@/lib/utils/typography-utils";
import { useThemeSwitcher } from "@/ui/components/theme/theme-context";

interface ApiGroupProps {
  searchQuery?: string;
  size?: "small" | "medium";
  isNotFoundDisplay?: boolean;
  isNotFound?: (notFound: boolean) => void;
  onLoadingChange?: (loading: boolean) => void;
}

const ApiGroup: React.FC<ApiGroupProps> = ({ searchQuery, size = "medium", isNotFoundDisplay = true, isNotFound, onLoadingChange }) => {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [cardHeight, setCardHeight] = useState<number | undefined>(undefined);
  const { data, loading, error } = useApiList<ApiResponse>({ autoFetch: true });
  const t = useTranslations();

  const apiData = data ? transformApiList(data) : [];
  const { accessibilitySettings } = useThemeSwitcher();

  const filteredData = apiData.filter(
    (item) =>
      item.title.toLowerCase().includes(searchQuery ?? "") ||
      item.content.some((c: string) =>
        c.toLowerCase().includes(searchQuery ?? "")
      )
  );

  useEffect(() => {
    if (onLoadingChange) {
      onLoadingChange(loading);
    }
  }, [loading, onLoadingChange]);

  const visibleData = size === "small" ? filteredData.slice(0, 2) : filteredData;
  const skeletonArray = Array.from({ length: size === "small" ? 2 : 4 }); // or 6 if you prefer

  const router = useRouter();

  useEffect(() => {
    if (searchQuery) {
      const noResults = !loading && Boolean(searchQuery) && visibleData.length === 0;
      if (isNotFound) {
        isNotFound(Boolean(noResults));
      }
    }
  }, [loading, searchQuery, visibleData, isNotFound]);

  // useEffect(() => {
  //   const updateHeights = () => {
  //     const heights = cardRefs.current.map((el) => el?.offsetHeight || 0);
  //     const maxHeight = Math.max(...heights);
  //     setCardHeight(maxHeight);
  //   };

  //   updateHeights();
  //   window.addEventListener("resize", updateHeights);
  //   return () => window.removeEventListener("resize", updateHeights);
  // }, [filteredData]);
  
  // function mapArray(arrContent: string[]) {
  //   console.log(arrContent);
  //   return arrContent.map((term) => `${translateThaiToEnglish[term]}` || "");
  // }

  return (
    <Grid
      container
      spacing={3}
      sx={{
        paddingX: { xs: 2, md: 4, lg: 6 },
        paddingY: 2,
        // alignItems: "stretch",
      }}
    >
      {isNotFoundDisplay && loading ? (
        skeletonArray.map((_, index) => (
          <Grid key={index} size={{ xs: 12, sm: 12, md: 12, lg: 6 }}>
            <ApiCard loading title={""} content={[]} imageSrc={""} />
          </Grid>
        ))
      ) : searchQuery && visibleData.length === 0 ? (
        <Grid sx={{ width: "100%" }}>
          {isNotFoundDisplay && (
          <Box
            sx={{
              textAlign: "center",
              color: "white",
              py: 4,
            }}
          >
            {/* <img
              src="/images/illustrations/not-found.svg" // ✅ change this to your image path
              alt="No results"
              style={{ maxWidth: 300, width: "100%", marginBottom: 24 }}
            /> */}
            <Typography
              variant="body1_medium"
              sx={{ fontSize: scaleClamp("clamp(14px, 2vw, 22px)", accessibilitySettings) }}
            >{t("API.dataNotFound")}</Typography>
          </Box>
          )}
        </Grid>
      ) : (
        visibleData.map((item) => (
          <Grid
            key={item.id}
            size={{ xs: 12, sm: 12, md: 12, lg: 6 }}
            sx={{ height: cardHeight }}
          >
            <ApiCard
              title={t(sourceGroupMap[item.sourceGroup])}
              content={(item.content)}
              imageSrc={item.imageSrc}
              forwardedRef={(el) => {
                if (el) {
                  cardRefs.current[item.id - 1] = el;
                }
              }}
              onClick={() => {
                const id = item.sourceGroup;
                router.push({
                  pathname: "/services/api-service/[id]",
                  params: { id },
                });
              }}
            />
          </Grid>
        ))
      )}
    </Grid>
  );
};
const sourceGroupMap: Record<string, string> = {
  CommunityStrength: "API.communityStrength",
  CommunityEconomy: "API.communityEconomy",
  QualityOfLife: "API.qualityOfLife",
  CommunityFunds: "API.communityFunds",
};

export default ApiGroup;