"use client";
import { Card, Grid2, useTheme } from "@mui/material";
import { useEffect, useState } from "react";
import UserInformation, {
  UserInformationBlog,
} from "@/ui/pages/user-management/id/user-information";
import {
  AgencyInformation,
  agencyInformationBlog,
} from "@/ui/pages/user-management/id/agency-information";

import {
  GRID_LAYOUT,
  HIGHT_CARD_ALL,
  HIGHT_CARD_ALL_CO,
  HIGHT_CARD_USER_INFO,
  HIGHT_CARD_AGENCY,
} from "@/lib/page-setting";
import { useProfile } from "@/lib/hooks/use-profile";
import { useThemeSwitcher } from "@/ui/components/theme/theme-context";

const UserProfile: React.FC = () => {
  const [agencyBlog, setAgencyBlog] = useState<agencyInformationBlog | null>(
    null
  );
  const { getProfile } = useProfile({
    autoFetch: false,
  });

  const [nonAgencyValue, setNonAgency] = useState<boolean>(false);
  const [userBlog, setUserBlog] = useState<UserInformationBlog | null>(null);
  const { currentTheme } = useThemeSwitcher();
  const isNormal = currentTheme === 'normal';
  const theme = useTheme();

  async function getUsermanageProfile() {
    const res = await getProfile();
    const data = res;
    if (data) {
      const userInfoCoordinatorData = res.coordinator;
      setAgencyBlog({
        agencyType: `${data.agencyType}`,
        agencyName: `${data.agencyName}`,
        ministry: `${data.ministry}`,
        companyTaxId: `${data.companyTaxId}`,
      });
      setNonAgency(`${data.isUserIsCoordinator}` === "false");
      setUserBlog({
        firstName: `${data.firstName}`,
        lastName: `${data.lastName}`,
        agencyPhoneNumber: `${data.agencyPhoneNumber}`,
        idCardNumber: `${data.citizenId}`,
        agencyEmail: `${data.email}`,
        phoneNumber: `${data.phoneNumber}`,
        contractor: coordinatorCheck(`${data.isUserIsCoordinator}`),
        nonAgencyInformation: {
          nonAgencyContractor: `${data.isUserIsCoordinator}` === "false",
          firstName: `${userInfoCoordinatorData.firstName}`,
          lastName: `${userInfoCoordinatorData.lastName}`,
          idCardNumber: `${userInfoCoordinatorData.citizenId}`,
          phoneNumber: `${userInfoCoordinatorData.phoneNumber}`,
        },
      });
    }
  }
  useEffect(() => {
    getUsermanageProfile();
  }, []);

  return (
    <Grid2 container direction={"column"} sx={GRID_POWER_LAYOUT}>
      <Grid2
        container
        direction={"row"}
        justifyContent={"center"}
        columnSpacing={GRID_LAYOUT.columnSpacing}
        rowSpacing={"4px"}
        py={{ xs: "4px", md: 2, lg: 4}}
      >
        <Grid2
          container
          direction={"column"}
          justifyContent={"space-between"}
          alignItems={"stretch"}
          columnSpacing={GRID_LAYOUT.columnSpacing}
          size={{ xs: 12, sm:11, md: 10, lg: 8, xl: 6 }}
          sx={{
            height: {
              xs: "100%",
              md: "100%",
              xl: nonAgencyValue ? HIGHT_CARD_ALL_CO : HIGHT_CARD_ALL,
              boxShadow: isNormal ?  "0 0 0 24px rgba(43, 33, 92, 0.5)" : "none",
              backgroundColor: isNormal ?  "rgba(43, 33, 92, 0.5)" : "none",
              borderRadius: "20px",
            },
          }}
        >
          <Card
            variant="outlined"
            sx={{
              borderRadius: "20px",
              backgroundColor: isNormal ? "#080740" : theme.palette.background.paper,
              px: 2,
              height: {
                xs: "100%",
                md: "100%",
                xl: nonAgencyValue ? HIGHT_CARD_ALL : HIGHT_CARD_USER_INFO,
              },
            }}
          >
            <UserInformation
              {...{
                userInformation: userBlog,
                nonAgencyContractor: nonAgencyValue,
                userManagement: false,
                acitveStatus: false,
                devMode: false,
                acitveStatusHandle: () => {},
                devModeHandle: () => {},
              }}
            />
          </Card>
          <Card
            variant="outlined"
            sx={{
              borderRadius: "20px",
              backgroundColor: isNormal ? "#080740" : theme.palette.background.paper,
              px: 2,
              height: {
                xs: "100%",
                md: "100%",
                xl: HIGHT_CARD_AGENCY,
              },
            }}
          >
            <AgencyInformation
              {...{
                agencyInfo: agencyBlog,
              }}
            />
          </Card>
        </Grid2>
      </Grid2>
    </Grid2>
  );
};

export default UserProfile;

const GRID_POWER_LAYOUT = {
  columnSpacing: "10px",
  rowSpacing: "5px",
  paddingHorizontal: "40px",
  paddingHorizontalXs: "8px",
  paddingVertical: "8px",
};

function coordinatorCheck(input: string) {
  if (`${input}` === "true") {
    return `บุคคลเดียวกับผู้ขอใช้งาน`;
  } else {
    return "บุคคลอื่น";
  }
}
