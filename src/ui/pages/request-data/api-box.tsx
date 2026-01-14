import {
  Box,
  Grid2,
  Button,
  Card,
  CardActions,
  CardContent,
  Typography,
  CardHeader,
} from "@mui/material";
import { dateConverterWithOutTime } from "@/lib/utils/time-converter-ymd";
import { useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { useLocale, useTranslations } from "next-intl";

export interface ApiBoxInterface {
  id: string;
  title: string;
  content: string;
  category: string;
  updated_date: Date;
  url_link: string;
  color: string;
}
export interface ApiBoxSortInterface {
  id: string;
  title: string;
  content: string[];
  category: string;
  updated_date: Date;
  url_link: string;
  color: string;
}

export interface ApiBoxInterfaceWithIndex {
  index: number;
  title: string;
  content: string[];
  category: string;
  updated_date: Date;
  url_link: string;
  color: string;
}

export default function ApiBox(apiBoxInput: ApiBoxInterfaceWithIndex) {
  const { index, title, content, updated_date, category, color } = apiBoxInput;
  const router = useRouter();
  const t = useTranslations("RequestData");
  const locale: "th" | "en" = useLocale() as "th" | "en";

  const handleOnclick = () => {
    // console.log(category);
    // const pathname = routing.pathnames["/request-data"];
    // if (locale === "en") {
    //   router.push({
    //     pathname: "/request-data/[id]",
    //     params: { id: `${category}` },
    //   });
    // } else {
    //   router.push({
    //     pathname: "/request-data/[id]",
    //     params: { id: `${category}` },
    //   });
    // }
  };

  return (
    <Card
      key={`Card${index}`}
      sx={{
        borderTop: 0,
        borderLeft: 1,
        borderRight: 1,
        borderBottom: 1,
        borderColor: { color },
        borderRadius: "8px",
      }}
    >
      <CardHeader
        title={`${category}`}
        sx={{
          ".MuiCardHeader-title": {
            fontSize: "20px",
            fontWeight: 600,
          },
          height: "12ch",
          color: `custom.backgroundColor.white`,
          backgroundColor: `${color}`,
          borderTop: 0,
          borderLeft: 1,
          borderRight: 1,
          borderColor: `${color}`,
          borderRadius: "8px 8px 0px 0px",
        }}
      />
      <CardContent
        sx={{
          height: "30ch",
        }}
      >
        <Grid2
          key={`grid_outer_${index}`}
          container
          direction="column"
          justifyContent={"space-between"}
        >
          <Box>
            <Grid2
              key={`grid_list_${index}`}
              container
              direction="column"
              justifyContent={"start"}
              alignItems={"start"}
              sx={{
                px: { xs: 1 },
              }}
            >
              {content.map((list, index_typo) => (
                <Typography
                  key={`Typography_${index}_${index_typo}`}
                  variant="body3_medium"
                  sx={{
                  }}
                >
                  • {list}
                </Typography>
              ))}
            </Grid2>
          </Box>
        </Grid2>
      </CardContent>
      <CardActions disableSpacing>
        <Box flex={1}>
          <Grid2
            key={`grid_footer_${index}`}
            container
            direction={{
              lg: "column",
              xl: "row",
            }}
            justifyContent={{
              lg: "center",
              xl: "space-between",
            }}
            alignItems={{
              lg: "stretch",
              xl: "center",
            }}
            gap={{ xs: 2, sm: 2, md: 2, lg: 2, xl: 0 }}
            py={{ xs: 2 }}
          >
            <Grid2
              key={`update_date_${index}`}
              container
              direction={{
                xl: "row",
              }}
              justifyContent={"center"}
              alignItems={{
                lg: "stretch",
                xl: "end",
              }}
              size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 6 }}
            >
              <Typography
                variant="body3_medium"
                letterSpacing="-0.02em"
                sx={{
                  color: "custom.typography.grey",
                }}
              >
                {`${t("latestUpdate")}:`}
              </Typography>
              <Typography
                variant="body3_medium"
                letterSpacing="-0.02em"
                sx={{
                  color: "custom.typography.grey",
                }}
              >
                {`${dateConverterWithOutTime(`${updated_date}`, locale)}`}
              </Typography>
            </Grid2>
            <Grid2
              key={`detail_${index}`}
              container
              justifyContent={{
                lg: "center",
                xl: "end",
              }}
              alignItems={{
                lg: "stretch",
                xl: "center",
              }}
              size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 6 }}
            >
              <Button
                onClick={handleOnclick}
                variant={"contained"}
                sx={{
                  width: {
                    xs: "100%",
                    sm: "100%",
                    md: "100%",
                    lg: "100%",
                    xl: "auto",
                  },
                  borderRadius: "70px",
                  backgroundColor: `${color}`,
                  px: 1,
                }}
              >
                <Typography
                  letterSpacing="-0.02em"
                  sx={{
                    textTransform: "none",
                  }}
                >
                  {`${t("viewDetails")}`}
                </Typography>
              </Button>
            </Grid2>
          </Grid2>
        </Box>
      </CardActions>
    </Card>
  );
}
