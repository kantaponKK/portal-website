import React, { useEffect, useRef, useState } from "react";
import { Box, Typography } from "@mui/material";
import Grid from "@mui/material/Grid2";
import { useApiList } from "@/lib/hooks/use-api-list";
import { transformApiList } from "@/lib/utils/converter";
import { useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import ApiCard from "../landing-page/api-card";
import DashboardCard from "./dashboard-card";
import { searchFromDashboard } from "@/lib/utils/search";

interface DashboardSearchProps {
  searchQuery: string;
  isNotFound?: (notFound: boolean) => void;
}

const DashboardSearch: React.FC<DashboardSearchProps> = ({ searchQuery, isNotFound }) => {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [cardHeight, setCardHeight] = useState<number | undefined>(undefined);
  const t = useTranslations();


  const results = searchFromDashboard(searchQuery, t);

  const router = useRouter();

  useEffect(() => {
    if (searchQuery) {
      const noResults =  Boolean(searchQuery) && results.length === 0;
      if (isNotFound) {
        isNotFound(Boolean(noResults));
      }
    }
  }, [searchQuery, results, isNotFound]);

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
      { 
        results.map((item) => (
          <Grid
            key={`dashboard-${item.id}-${item.labelT}-${item.url}`}
            size={{ xs: 12, sm: 12, md: 6, lg: 6 }}
            sx={{ height: cardHeight }}
          >
            <DashboardCard
              title={t(item.labelT)}
              url={item.url}
              forwardedRef={(el) => {
                if (el) {
                  cardRefs.current[item.id - 1] = el;
                }
              }}
              onClick={() => {
                const id = item.id;
                const page = `/services/${item.page}`;
                router.push({
                  pathname: page as "/services/data-development" | "/services/data-decision" | "/services/data-spatial" | "/services/data-forecasting",
                  query: { dashboard: id },
                });
              }}
            />
          </Grid>
        ))
      }
    </Grid>
  );
};

export default DashboardSearch;