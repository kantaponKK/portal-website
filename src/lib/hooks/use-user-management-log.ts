import { useState, useEffect, useCallback } from "react";
import { apiRequest } from "../utils/api";
import { ENDPOINT } from "../constants/api";

import {
  UserInfoLogRespond,
  UsermanageDetailRequest,
} from "@/lib/interface/user-manage-interface";

interface Options {
  autoFetch?: boolean
}
export const useUsermanagement = <T>({
  // url: string,
  // method: "GET" | "POST" | "PUT" | "DELETE",
  // options?: { data?: unknown },
  // auth: boolean = true,
  autoFetch = false,
}: Options) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Function to manually trigger API request
  const fetchData = useCallback(async (req: UsermanageDetailRequest) => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiRequest<T>({
        method: ENDPOINT.usermange.getLog.method,
        url: ENDPOINT.usermange.getLog.url,
        data: {

        },
        auth: true, // Optional, defaults to true
      });
      console.log(response);
      setData(response);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
    // }, [url, method, options, auth]);
  }, []);

  // useEffect(() => {
  //   if (autoFetch) {
  //     fetchData();
  //   }
  //   fetchData();
  // }, [url, method, JSON.stringify(options), auth]); // ✅ Prevents infinite loop

  // Automatically fetch data on mount if autoFetch is true
  useEffect(() => {
    // if (autoFetch) {
    //   fetchData();
    // }
  }, [fetchData, autoFetch]);

  return { data, loading, error, refetchLog: fetchData, fetchData, };
};

const mockresponse: UserInfoLogRespond[] = [
  {
    id: "_id",
    firstName: "firstName",
    lastName: "lastName",
    agency: "agency",
    idCardNumber: "1234567890123",
    phoneNumber: "0912345678",
    email: "user@email.com",
    createAt: new Date(),
    status: "active",
  },
  {
    id: "_id",
    firstName: "firstName",
    lastName: "lastName",
    agency: "agency",
    idCardNumber: "1234567890123",
    phoneNumber: "0912345678",
    email: "user@email.com",
    createAt: new Date(),
    status: "active",
  },
  {
    id: "_id",
    firstName: "firstName",
    lastName: "lastName",
    agency: "agency",
    idCardNumber: "1234567890123",
    phoneNumber: "0912345678",
    email: "user@email.com",
    createAt: new Date(),
    status: "active",
  },
  {
    id: "_id",
    firstName: "firstName",
    lastName: "lastName",
    agency: "agency",
    idCardNumber: "1234567890123",
    phoneNumber: "0912345678",
    email: "user@email.com",
    createAt: new Date(),
    status: "active",
  },
  {
    id: "_id",
    firstName: "firstName",
    lastName: "lastName",
    agency: "agency",
    idCardNumber: "1234567890123",
    phoneNumber: "0912345678",
    email: "user@email.com",
    createAt: new Date(),
    status: "active",
  },
];
