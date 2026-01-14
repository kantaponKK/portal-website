import React from "react";
import { Card, CardContent, Typography, Box } from "@mui/material";
import { SimplifiedSourceItem } from "@/lib/utils/converter";
import GradientButton from "@/ui/components/button/gradient-button";
import { useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import {
  scaleClamp,
} from "@/lib/utils/typography-utils";
import { useThemeSwitcher } from "@/ui/components/theme/theme-context";

interface ApiCardProps {
  item: SimplifiedSourceItem;
}

const ApiCard: React.FC<ApiCardProps> = ({ item }) => {
  const router = useRouter();
  const t = useTranslations("DataSpec");
  const { accessibilitySettings } = useThemeSwitcher();

  return (
    <Card
      key={item.source}
      sx={{
        marginBottom: 2,
        boxShadow: 3,
        backgroundColor: "rgba(255, 255, 255, 0.12)",
        borderRadius: "24px",
        overflow: "hidden",
      }}
    >
      <CardContent>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "flex-start", sm: "center" },
          }}
        >
          <Box sx={{ p: 2, flex: 8 }}>
            <Typography
              variant="h5"
              component="div"
              color="#E8ABFF"
              gutterBottom
              sx={{ fontSize: scaleClamp("clamp(16px, 2vw, 24px)", accessibilitySettings) }}
            >
              {item.source}
            </Typography>
            <Typography
              variant="body2"
              sx={{ fontSize: scaleClamp("clamp(14px, 1.5vw, 20px)", accessibilitySettings) }}
            >
              {item.description}
            </Typography>
          </Box>
          <Box
            sx={{
              p: 2,
              flex: 2,
              display: "flex",
              justifyContent: "flex-end",
              width: { xs: "100%", sm: "auto" },
            }}
          >
            <GradientButton
              label={t("apiSpecification")}
              onClick={function (): void {
                // router.push()
                const subId = item.source;
                const id = item.sourceGroup;
                router.push({
                  pathname: "/services/api-service/[id]/[subId]",
                  params: {
                    id,
                    subId,
                  },
                });
              }}
            />
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ApiCard;
