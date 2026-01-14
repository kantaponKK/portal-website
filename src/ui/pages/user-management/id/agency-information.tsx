import { CardContent, Divider, Grid2, Typography } from "@mui/material";
import { FC } from "react";
import {
  InformationContent,
  InformationMinistryContent,
} from "@/ui/pages/user-management/id/information-content";
import { checkTypeAgency } from "@/lib/utils/beautify";
import { useTranslations } from "next-intl";
import {
  scaleClamp,
} from "@/lib/utils/typography-utils";
import { useThemeSwitcher } from "@/ui/components/theme/theme-context";

export interface agencyInformationInterface {
  agencyInfo: agencyInformationBlog | null;
}

export interface agencyInformationBlog {
  agencyType: string;
  agencyName: string;
  ministry: string;
  companyTaxId: string;
}

export const AgencyInformation: FC<agencyInformationInterface> = (props) => {
  const { agencyInfo } = props;
  const t = useTranslations("UserManagement");
  const { accessibilitySettings } = useThemeSwitcher();

  return (
    <CardContent>
      <Typography
        variant="h2_large"
        display="block"
        gutterBottom
        sx={{fontSize: scaleClamp("clamp(16px, 2vw, 24px)", accessibilitySettings)}}
      >
        {t("agencyDetail")}
      </Typography>
      <Divider />
      <Grid2 container direction={"row"} spacing={1} pt={2}>
        <InformationContent
          attribute={`${t("agencyType")}:`}
          value={agencyCheck(`${agencyInfo?.agencyType}`)}
        />
        <InformationContent
          attribute={`${
            agencyCheck(`${agencyInfo?.agencyType}`) === `หน่วยงานภาครัฐ`
              ? t("publicAgencyName")
              : t("privateAgencyName")
          }:`}
          value={`${agencyInfo?.agencyName}`}
        />
        <AgencyIdMinitry
          {...{
            agencyInfo: agencyInfo,
          }}
        />
      </Grid2>
    </CardContent>
  );
};

function agencyCheck(input: string) {
  console.log(input);
  if (input.slice(0, "private".length) === "private") {
    return `หน่วยงานเอกชน`;
  }
  if (input.slice(0, "government".length) === "government") {
    return `หน่วยงานภาครัฐ`;
  } else {
    return "-";
  }
}
export const AgencyIdMinitry: FC<agencyInformationInterface> = (props) => {
  const { agencyInfo } = props;
  const t = useTranslations("UserManagement");

  if (agencyCheck(`${agencyInfo?.agencyType}`) === `หน่วยงานภาครัฐ`) {
    return (
      <InformationMinistryContent
        attribute={`${t("department")}:`}
        value={`${agencyInfo?.ministry}`}
      />
    );
  } else {
    return (
      <InformationContent
        attribute={`${t("taxId")}:`}
        value={`${agencyInfo?.companyTaxId}`}
      />
    );
  }
};
