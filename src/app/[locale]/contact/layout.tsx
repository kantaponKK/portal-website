import FrameLayout from "@/ui/components/page-layout/frame-layout";
import { useTranslations } from "next-intl";

export default function Layout({ children }: { children: React.ReactNode }) {
  const t = useTranslations("Contact");

  return <FrameLayout title={t("title")}>{children}</FrameLayout>;
}
