import FrameLayout from "@/ui/components/page-layout/frame-layout";
import ApiDataSpec from "@/ui/pages/services/api-service/api-specification/api-data-spec";
import { Box } from "@mui/material";
import { useTranslations } from "next-intl";

const ProtectedPage: React.FC = () => {
  const t = useTranslations("Header");
  return (
    <FrameLayout title={t("apiService")} showBackButton={true}>
      <ApiDataSpec />
    </FrameLayout>
  );
};
export default ProtectedPage;
