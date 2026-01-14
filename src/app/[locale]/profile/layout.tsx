"use client";
import PageTitle from "@/ui/components/page-layout/page-title";
import BackButton from "@/ui/components/button/back-button";
import { Grid2 } from "@mui/material";
import { useRouter } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { routing } from "@/i18n/routing";
import FrameLayout from "@/ui/components/page-layout/frame-layout";

export default function Layout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const locale = useLocale();
  const handleOnclick = () => {
    const pathname = routing.pathnames["/home"];

    if (locale === "en") {
      router.push(pathname.en);
    } else {
      router.push(pathname.th);
    }
  };
  const t = useTranslations("UserProfile");

  return (
    <FrameLayout title={t("title")} showBackButton={true}>
      {children}
    </FrameLayout>
    // <Grid2
    //   sx={{
    //     px: { md: "8px", lg: "124px" },
    //   }}
    // >
    //   <BackButton gobackFunction={handleOnclick} />
    //   <PageTitle title={t("title")} />
    //   {children}
    // </Grid2>
  );
}
