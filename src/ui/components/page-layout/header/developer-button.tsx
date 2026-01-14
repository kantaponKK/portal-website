"use client";
import { isDeveloper } from "@/lib/utils/role-utils";
import { Grid2, Button, Typography } from "@mui/material";
import { useSession } from "next-auth/react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function DeveloperButton() {
  const t = useTranslations("Header");
  const [isClient, setIsClient] = useState(false);
  const { data: session } = useSession();

  useEffect(() => {
    setIsClient(true);
  }, []);
  
  const onClick = () => {
    window.open(
      "https://portal-bigdata.cdd.go.th/apps/developer/account/token",
      "_blank"
    );
  };

  if (!isClient || !session) {
    return null; // Avoid rendering the form on the server-side
  }

  if (!isDeveloper(session?.user?.roles || [])) {
    return null; // Avoid rendering the form on the server-side
  }

  return (
    <Grid2 key={"DeveloperButton"}>
      <Button
        variant="outlined"
        key={"developer-button-1"}
        onClick={onClick}
        sx={{
          border: "1px solid",
          borderColor: "#FFFFFF",
          borderRadius: "25px",
          color: "white",
          display: { xs: "none", lg: "block" },
        }}
      >
        <Grid2
          key={"developer_logo"}
          container
          direction="row"
          justifyContent={"start"}
          alignItems={"center"}
          
          wrap="nowrap" // Prevent items from wrapping
          // sx={{ overflow: 'hidden' }} // Prevent container overflow
          maxWidth="160px"
          gap={1}
        >
          <Image
            src={`/icons/TreeStructure.svg`}
            width={18}
            height={18}
            alt={`developer_logo`}
          />
          <Typography
            sx={{
              typography: { xl: "body1_medium", lg: "body3_medium" },
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              flexShrink: 1,
              flexGrow: 1,
              minWidth: 0, // 🚨 Key for ellipsis inside flex containers
            }}
          >{`${t("developer")}`}</Typography>
        </Grid2>
      </Button>

      <Button
        variant="outlined"
        key={"developer-button-2"}
        onClick={onClick}
        sx={{
          mt: "4px",
          // border: "1px solid",
          // borderColor: "#FFFFFF",
          borderRadius: "25px",
          color: "white",
          display: { xs: "block", lg: "none" },
        }}
      >
        <Image
          src={`/icons/TreeStructure.svg`}
          width={18}
          height={18}
          alt={`developer_logo`}
        />
      </Button>
    </Grid2>
  );
}
