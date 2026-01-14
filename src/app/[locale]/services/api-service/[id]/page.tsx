"use client";
import { useApiList } from "@/lib/hooks/use-api-list";
import { getSourcesByGroup, mapSource } from "@/lib/utils/converter";
import FrameLayout from "@/ui/components/page-layout/frame-layout";
import ApiDetail from "@/ui/pages/services/api-service/api-detail";

const ProtectedPage: React.FC = () => {

  const { data, loading, error } = useApiList<ApiResponse>({ autoFetch: true });
  
  const lastPathName = typeof window !== "undefined" ? window.location.pathname.split("/").pop() : "";
  const sources = data ? getSourcesByGroup(data, lastPathName ? lastPathName : "") : [];

  return (
    <FrameLayout title={lastPathName? mapSource(lastPathName) : ""} showBackButton={true}>
      {data && <ApiDetail data={sources} />}
    </FrameLayout>
  );
};
export default ProtectedPage;
