import { useState, useEffect, useCallback, useRef } from "react";
import { apiRequest } from "../utils/api";
import { ENDPOINT } from "../constants/api";

interface VisitorCountResponse {
  visitor_count: number;
}


export const useVisitorCount = <T,>({
  autoFetch = false,
}) => {
  const [data, setData] = useState(<VisitorCountResponse | null>(null));
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const isFetchingRef = useRef<boolean>(false); // <-- prevent duplicate calls

  // Function to add new data (POST)
  const getVisitorCount = useCallback(async () => {
    if (isFetchingRef.current) return; // <-- Prevent duplicate/concurrent requests

    setLoading(true);
    setError(null);
    const domain = process.env.NEXT_PUBLIC_API_DATA_URL;
    try {
      const response = await apiRequest<ApiResponse>({
        baseURL: domain,
        method: ENDPOINT.visitorCount.getVisitorCount.method,
        url: ENDPOINT.visitorCount.getVisitorCount.url,
        auth: false,
      });
      
      setData(response.results);
      return response;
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
      getVisitorCount();
    }
  }, [getVisitorCount, autoFetch]);


  return { data, loading, error, getVisitorCount };
};
