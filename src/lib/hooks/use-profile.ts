import { useState, useEffect, useCallback } from "react";
import { apiRequest } from "../utils/api";
import { ENDPOINT } from "../constants/api";
import { useSession } from "next-auth/react";

export const useProfile = <T,>({
  autoFetch = false,
}) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const { data: session } = useSession(); //* use session to check if user is logged in only!

  // Function to add new data (POST)
  const getProfile = useCallback(async () => {
    setLoading(true);
    setError(null);
    const domain = process.env.NEXT_PUBLIC_API_DATA_URL;
    try {
      const response = await apiRequest<ApiResponse>({
        baseURL: domain,
        method: ENDPOINT.apiData.getProfile.method,
        url: ENDPOINT.apiData.getProfile.url,
        auth: true,
      });
      return response.results;
    } catch (err: any) {
      if (err.response.status === 401) {
        setError("กรุณาเข้าสู่ระบบ");
      } else {
        setError("เกิดข้อผิดพลาด");
      }
    } finally {
      setLoading(false);
    }
  }, []);


  return { data, loading, error, getProfile };
};
