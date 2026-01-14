import { useState, useEffect, useCallback, useRef } from "react";
import { apiRequest } from "../utils/api";
import { ENDPOINT } from "../constants/api";
import { useSession } from "next-auth/react";
import { ApiItem } from "../utils/converter";

export const useApiList = <T,>({
  autoFetch = false,
}) => {
  const [data, setData] = useState<ApiItem[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const isFetchingRef = useRef<boolean>(false); // <-- prevent duplicate calls

  // Function to add new data (POST)
  const getApiList = useCallback(async () => {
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
      
      setData(mappedApiList);
      return mappedApiList;
    } catch (err: any) {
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

  useEffect(() => {
    if (autoFetch) {
      getApiList();
    }
  }, [getApiList, autoFetch]);


  return { data, loading, error, getApiList };
};
