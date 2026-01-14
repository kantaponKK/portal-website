import { Grid2, Typography, Avatar, Button, Box, Tooltip, useTheme } from "@mui/material";
import { useSession } from "next-auth/react";
import {
  ReactElement,
  JSXElementConstructor,
  ReactNode,
  ReactPortal,
  useState,
} from "react";
import { useProfile } from "@/lib/hooks/use-profile";
import { useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import GrowButton from "../../../pages/landing-page/grow-button";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Image from "next/image";
import {
  scaleClamp,
} from "@/lib/utils/typography-utils";
import { useThemeSwitcher } from "../../theme/theme-context";

interface Session {
  user?: {
    username?: string;
  };
}

interface ProfileButtonProps {
  session: Session | null;
}

export default function ProfileButton({ session }: ProfileButtonProps) {
  const router = useRouter();
  const t = useTranslations("Header");
  const { currentTheme, accessibilitySettings } = useThemeSwitcher(); // 'normal' | 'dark' | 'light'
  const isNormal = currentTheme === 'normal';
  const theme = useTheme();
  
  const {
    data: profile,
    loading,
    error,
    getProfile,
  } = useProfile<{ name: string; email: string }>({
    autoFetch: true, // Automatically fetch on component mount
  });
  if (session) {
    return (
      <Grid2
        container
        justifyContent={"end"}
        alignItems={"center"}
        direction={"row"}
        spacing={{ xs: 1, lg: 2 }}
        sx={{
          p: { xs: 0, lg: 1 },
          py: { xs: 1 },
        }}
      >
        <Grid2
          sx={{
            display: { xs: "none", lg: "flex" },
            pl: 1,
          }}
        >
          <Tooltip title={session?.user?.username || ""}>
            <Typography
              variant="body1_medium"
              sx={{
                textAlign: 'center',
                fontSize: scaleClamp('clamp(14px, 2vw, 18px)', accessibilitySettings),
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                maxWidth: '300px',     // or a specific width like '200px'
                display: 'block',      // ensure block-level layout for ellipsis
                color: isNormal ? '#E0E0E0' : theme.palette.text.primary,
              }}
            >
              {session?.user?.username}
            </Typography>
          </Tooltip>
        </Grid2>
        <Grid2
          sx={{
            display: { xs: "none", lg: "flex" },
          }}
        >
          <ExpandMoreIcon sx={{width: 24, height: 24}}/>
        </Grid2>
        <Grid2
          sx={{
            display: { xs: "flex", lg: "none" },
            py: 1,
          }}
        >
        <Avatar sx={{ width: 24, height: 24 }}>
          <Image
            src="/images/menu/user.png" // path inside public folder
            alt="More"
            width={24}
            height={24}
            style={{
              objectFit: "cover",
              borderRadius: "50%",
            }}
          />
        </Avatar>
        </Grid2>
      </Grid2>
    );
  } else {
    return (
      <>
      <Box display={{ xs: "none", md: "flex" }} alignItems="center">
        <GrowButton label={`${t("login")}`} onClick={() => router.push("/login") }/>
      </Box>
      <Box display={{ xs: "flex", md: "none" }} alignItems="center" onClick={() => router.push("/login")}>
         <Avatar sx={{ width: 24, height: 24 }}>
          <Image
            src="/images/menu/user.png" // path inside public folder
            alt="More"
            width={24}
            height={24}
            style={{
              objectFit: "cover",
              borderRadius: "50%",
            }}
          />
        </Avatar>
      </Box>
      </>

      // <Box
      //   key={"login"}
      //   sx={
      //     {
      //       // display: { xs: "none", lg: "block" },
      //     }
      //   }
      //   onClick={() => router.push("/login")}
      //   style={{
      //     border: "1px solid #FFFFFF",
      //     borderRadius: "25px",
      //     color: "white",
      //     padding: "8px 16px",
      //     cursor: "pointer",
      //     textAlign: "center",
      //   }}
      // >
      //   <Typography
      //     variant="body1_large"
      //     sx={{
      //       textAlign: "center",
      //       typography: { xs: "body2_medium", lg: "body1_large" },
      //     }}
      //   >
      //     {`${t("login")}`}
      //   </Typography>
      // </Box>
    );
  }
}
