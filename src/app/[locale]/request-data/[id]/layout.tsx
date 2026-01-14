"use client";
import PageTitle from "@/ui/components/page-layout/page-title";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";

export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const t = useTranslations("DataSpec");
  let path = pathname;
  if (path) {
    // path = decodeURIComponent(path.slice("/th/request-data/".length));
    path = decodeURIComponent(path.slice(path.lastIndexOf("/") + 1));
  }
  return (
    <div>
      <PageTitle title={t(`apiService`)} showBackButton={true} />
      {children}
    </div>
  );
}
