
import RequestData from "@/ui/pages/request-data/request-data";
import PageTitle from "@/ui/components/page-layout/page-title";
import { useTranslations } from "next-intl";

const ProtectedPage: React.FC = () => {
  const t = useTranslations("RequestData");

  return (
    <div>
      <PageTitle title={t("apiList")} />
      <RequestData />
    </div>
  );
};
export default ProtectedPage;
