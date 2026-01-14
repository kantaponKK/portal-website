import { useState, useEffect, useCallback } from "react";
import { apiRequest } from "../utils/api";
import { ENDPOINT } from "../constants/api";

/**
 * Custom hook for making API requests
 * @param url API endpoint (e.g., "/users")
 * @param method HTTP method (GET, POST, etc.)
 * @param options Request config (data, headers, etc.)
 * @param auth If true, includes access token
 */
export const useLogin = <T>({}) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Function to add new data (POST)
  const login = useCallback(async (data: unknown) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiRequest<T>({
        method: ENDPOINT.authen.login.method,
        url: ENDPOINT.authen.login.url,
        data: data, // The data to be sent in the request body
        auth: true, // Optional, defaults to true
      });
      setData(response);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, login };
};
