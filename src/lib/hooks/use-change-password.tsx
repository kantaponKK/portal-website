import { useState, useEffect, useCallback } from "react";
import { apiRequest } from "../utils/api";
import { ENDPOINT } from "../constants/api";
import { env } from "process";

interface ChangePasswordData {
  oldPassword: string;
  newPassword: string;
}

export const useChangePassword = <T,>({}) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const domain = process.env.NEXT_PUBLIC_AUTHENTICATION_URL;
  // Function to add new data (POST)
  const changePassword = useCallback(async (data: ChangePasswordData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiRequest<ApiResponse>({
        method: ENDPOINT.authen.changePassword.method,
        url: domain + ENDPOINT.authen.changePassword.url,
        data: data,
        auth: true,
      });

      return response;
    } catch (err: any) {
      if (err.response.status === 401) {
        setError("oldPasswordIsWrong");
      } else {
        setError("errorOccur");
      }
    } finally {
      setLoading(false);
    }
    console.log(error);
  }, []);

  return { data, loading, error, changePassword };
};
