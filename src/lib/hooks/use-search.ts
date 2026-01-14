import { useState, useEffect, useCallback, useRef } from "react";
import { apiRequest } from "../utils/api";
import { ENDPOINT } from "../constants/api";
import { useSession } from "next-auth/react";
import { ApiItem, GroupedApiItem } from "../utils/converter";
import { searchFromApi, searchFromDashboard } from "../utils/search";
import { Dashboard } from "@mui/icons-material";

export type SearchResults = {
  ApiResults: GroupedApiItem[];
  DashboardResults: {
    id: number;
    label: string;
    labelT: string;
    icon: string;
    url: string; }[];
}

export const useSearch = <T,>({
  autoFetch = false,
}) => {
  const [data, setData] = useState<null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const isFetchingRef = useRef<boolean>(false); // <-- prevent duplicate calls

  // Function to add new data (POST)
  const getSearch = useCallback(async (search: string, t: any) => {
    if (isFetchingRef.current) return; // <-- Prevent duplicate/concurrent requests

    setLoading(true);
    setError(null);
    const domain = process.env.NEXT_PUBLIC_API_DATA_URL;
    try {
      const response = await apiRequest<ApiResponse>({
        baseURL: domain,
        method: ENDPOINT.apiData.getApiList.method,
        url: ENDPOINT.apiData.getApiList.url,
      });

      const mappedApiList: ApiItem[] = response.results.apiList.map((item: any) => ({
        sourceGroup: item.sourceGroup,
        source: item.source,
        description: item.description,
        schemaName: item.schemaName,
      }));

      console.log("Mapped API List:", mappedApiList);
      const apiResults = searchFromApi(search, mappedApiList);
      const dashboardResults = searchFromDashboard(search, t);

      console.log("ApiResults", apiResults);
      console.log("DashboardResults", dashboardResults);

      const SearchResults: SearchResults = {
        ApiResults: apiResults,
        DashboardResults: dashboardResults,
      }
      // setData({ ApiResults, DashboardResults });
      return SearchResults;
    } catch (err: any) {
      console.error("Error fetching API data:", err);
      if (err.response.status === 401) {
        setError("การเข้าถึงถูกปฏิเสธ");
      } else {
        setError("เกิดข้อผิดพลาด");
      }
    } finally {
      setLoading(false);
      isFetchingRef.current = false; // Reset flag after request completes
    }
  }, []);

  return { data, loading, error, getSearch };
};
