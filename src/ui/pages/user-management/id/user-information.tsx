import { CardContent, Divider, Grid2, Switch, Typography } from "@mui/material";
import { InformationContent } from "@/ui/pages/user-management/id/information-content";
import React, { FC } from "react";
import { idCardBeautify, mobileBeautify } from "@/lib/utils/beautify";
import { HIGHT_CARD_USER_INFO_CO } from "@/lib/page-setting";
import { useTranslations } from "next-intl";
import {
  scaleClamp,
} from "@/lib/utils/typography-utils";
import { useThemeSwitcher } from "@/ui/components/theme/theme-context";

interface UserInformationInterface {
  userInformation: UserInformationBlog | null;
  nonAgencyContractor: boolean;
  userManagement: boolean;
  acitveStatus: boolean;
  devMode: boolean;
  acitveStatusHandle: () => void;
  devModeHandle: () => void;
}

export interface UserInformationBlog {
  firstName: string;
  lastName: string;
  idCardNumber: string;
  agencyPhoneNumber: string;
  agencyEmail: string;
  phoneNumber: string;
  contractor: string;
  nonAgencyInformation: NonAgencyInformationBlog;
}

export interface NonAgencyInformationBlog {
  nonAgencyContractor: boolean;
  firstName: string;
  lastName: string;
  idCardNumber: string;
  phoneNumber: string;
}

const UserInformation: FC<UserInformationInterface> = (props) => {
  const { accessibilitySettings } = useThemeSwitcher();
  
  const {
    userInformation,
    nonAgencyContractor,
    userManagement,
    acitveStatus,
    devMode,
    acitveStatusHandle,
    devModeHandle,
  } = props;
  const t = useTranslations("UserManagement");

  return (
    <CardContent>
      <Grid2
        container
        direction={"row"}
        justifyContent={"space-between"}
        pt={2}
      >
        <Typography
          variant="h2_large"
          display="block"
          gutterBottom
          sx={{ fontSize: scaleClamp("clamp(16px, 2vw, 24px)", accessibilitySettings) }}
        >
          {t("userDetail")}
        </Typography>
        <SwitchAcitveMode
          shown={userManagement}
          valueSwitch={acitveStatus}
          switchHandle={acitveStatusHandle}
        />
      </Grid2>
      <Divider />
      <Grid2
        container
        direction={"column"}
        justifyContent={"space-between"}
        spacing={2}
        pt={2}
      >
        <InformationContent
          attribute={`${t("firstName")}:`}
          value={`${userInformation?.firstName}`}
        />
        <InformationContent
          attribute={`${t("lastName")}:`}
          value={`${userInformation?.lastName}`}
        />
        <InformationContent
          attribute={`${t("idCard")}:`}
          value={idCardBeautify(`${userInformation?.idCardNumber}`)}
        />
        <InformationContent
          attribute={`${t("agencyPhoneNumber")}:`}
          value={mobileBeautify(`${userInformation?.agencyPhoneNumber}`)}
        />
        <InformationContent
          attribute={`${t("agencyEmail")}:`}
          value={`${userInformation?.agencyEmail}`}
        />
        <InformationContent
          attribute={`${t("mobilePhoneNumber")}:`}
          value={mobileBeautify(`${userInformation?.phoneNumber}`)}
        />
        <SwitchDevMode
          shown={userManagement}
          valueSwitch={devMode}
          switchHandle={devModeHandle}
        />
        <InformationContent
          attribute={`${t("coordinator")}:`}
          value={`${userInformation?.contractor}`}
        />
        <NonAgencyInformation
          {...{
            nonAgencyContractor: nonAgencyContractor,
            firstName: `${userInformation?.nonAgencyInformation?.firstName}`,
            lastName: `${userInformation?.nonAgencyInformation?.lastName}`,
            idCardNumber: `${userInformation?.nonAgencyInformation?.idCardNumber}`,
            phoneNumber: `${userInformation?.nonAgencyInformation?.phoneNumber}`,
          }}
        />
      </Grid2>
    </CardContent>
  );
};
export default UserInformation;

const NonAgencyInformation: FC<NonAgencyInformationBlog> = (props) => {
  const t = useTranslations("UserManagement");
  const { accessibilitySettings } = useThemeSwitcher();

  const {
    nonAgencyContractor,
    firstName,
    lastName,
    idCardNumber,
    phoneNumber,
  } = props;

  if (nonAgencyContractor) {
    return (
      <CardContent
        sx={{
          px: 2,
          mx: 1,
          backgroundColor: "#2E2750",
          height: 1,
          borderRadius: "20px",
        }}
      >
        <Typography
          variant="h3_medium"
          color="#E0E0E0"
          display="block"
          gutterBottom
          sx={{ fontSize: scaleClamp("clamp(14px, 2vw, 22px)", accessibilitySettings) }}
        >
          {t("otherPerson")}
        </Typography>
        <Divider />
        <Grid2 container direction={"row"} spacing={1} pt={2}>
          <InformationContent
            attribute={`${t("firstName")}:`}
            value={firstName}
          />
          <InformationContent
            attribute={`${t("lastName")}:`}
            value={lastName}
          />
          <InformationContent
            attribute={`${t("idCard")}:`}
            value={idCardBeautify(idCardNumber)}
          />
          <InformationContent
            attribute={`${t("mobilePhoneNumber")}:`}
            value={mobileBeautify(phoneNumber)}
          />
        </Grid2>
      </CardContent>
    );
  } else {
    return <></>;
  }
};

export function SwitchDevMode(props: statusSwitch) {
  const t = useTranslations("UserManagement");
  if (props.shown) {
    return (
      <>
        <Grid2 container justifyContent={"start"} size={{ xs: 6 }}>
          <Typography variant="h3_medium" color="custom.typography.grey">
            {t("developer")}:
          </Typography>
        </Grid2>
        <Grid2 container justifyContent={"end"} size={{ xs: 6 }}>
          <Typography
            variant="h3_medium"
            align="right"
            color="custom.typography.blue"
            sx={{
              width: {
                xs: "75%",
                sm: "100%",
              },
              display: "inline-block",
              wordBreak: "break-word",
            }}
          >
            <StatusSwitch
              shown={props.shown}
              valueSwitch={props.valueSwitch}
              switchHandle={props.switchHandle}
            />
          </Typography>
        </Grid2>
      </>
    );
  } else {
    return <></>;
  }
}

export function SwitchAcitveMode(props: statusSwitch) {
  if (props.shown) {
    return (
      <>
        <Grid2 container>
          <Typography
            variant="h2_large"
            color="custom.typography.blackTitle"
            display="block"
            gutterBottom
          >
            ผู้ใช้เปิดใช้งาน :
          </Typography>
          <StatusSwitch
            shown={props.shown}
            valueSwitch={props.valueSwitch}
            switchHandle={props.switchHandle}
          />
        </Grid2>
      </>
    );
  } else {
    return <></>;
  }
}

interface statusSwitch {
  shown: boolean;
  valueSwitch: boolean;
  switchHandle: () => void;
}
const StatusSwitch: FC<statusSwitch> = (props) => {
  const { shown, valueSwitch, switchHandle } = props;

  if (shown === true) {
    return (
      <Switch
        checked={valueSwitch}
        onChange={switchHandle}
        sx={{
          "& .MuiSwitch-switchBase": {
            "&.Mui-checked": {
              "& + .MuiSwitch-track": {
                backgroundColor: "#75EC58",
                opacity: 1,
                "&.Mui-disabled + .MuiSwitch-track": {
                  opacity: 0.5,
                },
              },
              "& .MuiSwitch-thumb:before": {
                backgroundColor: "custom.typography.white",
              },
            },
            "&.Mui-unchecked": {
              "& + .MuiSwitch-track": {
                backgroundColor: "#C7C7CC",
                opacity: 1,
                "&.Mui-disabled + .MuiSwitch-track": {
                  opacity: 0.5,
                },
              },
            },
          },
          "& .MuiSwitch-thumb": {
            backgroundColor: "custom.typography.white", //TODO:
          },
        }}
      />
    );
  } else {
    return <></>;
  }
};
