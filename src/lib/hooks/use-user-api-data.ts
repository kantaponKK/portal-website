import { useState, useCallback } from "react";
import { apiRequest } from "../utils/api";
import { ENDPOINT } from "../constants/api";
import { DynamicObject } from "../utils/create-filter";


export const useApiDataLog = <T>({
  autoFetch = true,
}) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const domain = process.env.NEXT_PUBLIC_API_DATA_URL;

  const fetchApiData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {

      const response = await apiRequest<ApiResponse>({
        baseURL: domain,
        method: ENDPOINT.apiData.getApi.method,
        url: `${ENDPOINT.apiData.getApi.url}`,
        auth: false, // Optional, defaults to true
      });
      console.log(response)
      if (response) {
        return response.results;
      }
      else {
        return null
      }
    } catch (err: any) {
      if (err?.response?.status === undefined) {
        setError("ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้ กรุณาลองใหม่อีกครั้ง");
      } else {
        setError("เกิดข้อผิดพลาด");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchApiDocumentData = useCallback(async ({ req }: { req: DynamicObject }) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiRequest<ApiResponse>({
        baseURL: domain,
        method: ENDPOINT.apiData.getApi.method,
        url: `${ENDPOINT.apiData.getApi.url}/${req.category}`,
        config:
        {
          params: req
        },
        auth: false, // Optional, defaults to true
      });
      if (response) {
        return response.results;
      }
      else {
        return null
      }
    } catch (err: any) {
      if (err?.response?.status === undefined) {
        setError("ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้ กรุณาลองใหม่อีกครั้ง");
      } else {
        setError("เกิดข้อผิดพลาด");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchApiDocumentOpenApiData = useCallback(async ({ req }: { req: DynamicObject }) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiRequest<ApiResponse>({
        baseURL: domain,
        method: ENDPOINT.apiData.getApiOpenApi.method,
        url: `${ENDPOINT.apiData.getApiOpenApi.url}/${req.sourceName}`,
        config:
        {
          params: req
        },
        auth: false, // Optional, defaults to true
      });
      if (response) {
        return response.results;
      }
      else {
        return null
      }
    } catch (err: any) {
      if (err?.response?.status === undefined) {
        setError("ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้ กรุณาลองใหม่อีกครั้ง");
      } else {
        setError("เกิดข้อผิดพลาด");
      }
    } finally {
      setLoading(false);
    }
  }, []);



  return { data, loading, error, fetchApiData, fetchApiDocumentData, fetchApiDocumentOpenApiData };
};
