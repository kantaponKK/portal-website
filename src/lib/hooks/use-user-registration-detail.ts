import { useState, useCallback } from "react";
import { apiRequest } from "../utils/api";
import { ENDPOINT } from "../constants/api";

interface UserRegistrationDetailInterface {
 id: ""
}

export const useUserRegistrationDetail = <T,>({ }) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUserRegistrationDetail = useCallback(async (data: UserRegistrationDetailInterface) => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiRequest<T>({
        method: ENDPOINT.usermange.getDetail.method,
        url: ENDPOINT.usermange.getDetail.url,
        data: data,
        auth: true, // Optional, defaults to true
      });
      setData(response);
    } catch (err: any) {
      if (err.response.status === 404) {
        setError("data not found");
      } else {
        setError("เกิดข้อผิดพลาด");
      }
    } finally {
      setLoading(false);
    }
  }, []);


  return { data, loading, error, fetchUserRegistrationDetail };
};
