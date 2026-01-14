import axios, { AxiosRequestConfig, AxiosResponse } from "axios";
import { getSession } from "next-auth/react";
import { encodeBasicAuth } from "./basic-auth";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3040";
const BASIC_USERNAME = process.env.NEXT_PUBLIC_BASIC_AUTH_USERNAME || "cdd";
const BASIC_PASSWORD = process.env.NEXT_PUBLIC_BASIC_AUTH_PASSWORD || "cddapi";

const api = axios.create({
  // baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // Enable for cookies-based authentication if needed
});

interface ApiRequestOptions {
  method: string; // HTTP method
  url: string; // API endpoint (e.g., "/users")
  data?: unknown; // Request body (optional)
  auth?: boolean; // Optional auth flag, defaults to true
  sessionToken?: string; // Optional session token flag, defaults to false
  token?: string; // Optional token for register requests
  config?: AxiosRequestConfig; // Additional Axios configuration (optional)
  baseURL?: string
}

/**
 * Common API request function
 * @param options Object containing method, url, data, auth flag, and config
 */
export const apiRequest = async <T>({
  baseURL,
  method,
  url,
  data,
  auth = false, // Default to true for authenticated requests
  sessionToken,
  token,
  config,
}: ApiRequestOptions): Promise<T> => {
  try {
    const headers: Record<string, string> = {};

    // Attach token only for authenticated requests
    if (auth) {
      // const token = localStorage.getItem("accessToken"); // Adjust storage method if needed
      const session = await getSession();
      // headers.Authorization = `eyJhbGciOiJSUzI1NiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICJFb2VnWDZfUk02VVE2eDFWRmZrSXk0eUNYODRlRkxDX09YbWNVUGpLaHI0In0.eyJleHAiOjE3NDQyMDYyNTksImlhdCI6MTc0NDE3MDI1OSwianRpIjoiNTUyMWNmYjEtN2UwYi00MTdiLTkzY2YtNmZlNjA3YzkyODQ4IiwiaXNzIjoiaHR0cDovL2tleWNsb2FrL3JlYWxtcy9DREQiLCJhdWQiOiJhY2NvdW50Iiwic3ViIjoiNmYxZTlkODMtZTJmOC00YjkzLWFmZmMtYWZjZWExNjlhYmRlIiwidHlwIjoiQmVhcmVyIiwiYXpwIjoicG9ydGFsIiwic2lkIjoiODZhYWEyMDYtOTBiNC00MmZlLThkZjktY2Y3OWIwY2VhZjhmIiwiYWNyIjoiMSIsImFsbG93ZWQtb3JpZ2lucyI6WyIvKiJdLCJyZWFsbV9hY2Nlc3MiOnsicm9sZXMiOlsib2ZmbGluZV9hY2Nlc3MiLCJ1bWFfYXV0aG9yaXphdGlvbiIsImRlZmF1bHQtcm9sZXMtY2RkIl19LCJyZXNvdXJjZV9hY2Nlc3MiOnsiYWNjb3VudCI6eyJyb2xlcyI6WyJtYW5hZ2UtYWNjb3VudCIsIm1hbmFnZS1hY2NvdW50LWxpbmtzIiwidmlldy1wcm9maWxlIl19fSwic2NvcGUiOiJvcGVuaWQgcHJvZmlsZSBlbWFpbCIsImVtYWlsX3ZlcmlmaWVkIjpmYWxzZSwibmFtZSI6InR0IHR0IiwicHJlZmVycmVkX3VzZXJuYW1lIjoidGVzdC4wOEBnbWFpbC5jb20iLCJnaXZlbl9uYW1lIjoidHQiLCJmYW1pbHlfbmFtZSI6InR0IiwiZW1haWwiOiJ0ZXN0LjA4QGdtYWlsLmNvbSJ9.Nw0YiBe_5RoRVCgvRJ2wPnIYkAvC6f9_ADY67QdoAPvSO_gAFclXn_17W-n2qQo1GZCPPUm1awop0QAhCiDXMrTBgNY43hzt0CMpft8e2VTBqS6fopLdv4-QV-_2aNg3yTwo52da5tqg5F4Jpnq7fwffONW90vHbntRxhRsJLdWFZ0hZbMEegMmtSnFGi5Z77AEpCwcSwPjZpan1F9wGXQr7DAmG8jgBFgKGmDVZa3J8oYHKrraJWgNFbaS9Mxxuv11akRDtsXDg_ZN6EC8YR1PcGGF-HyLTvug4Oc0xbN8NCFoRt1pjxI1uSmkanx8Caa_zPgkGQwatFILholZ34w`
      if (session?.accessToken) {
        headers.Authorization = `Bearer ${session?.accessToken}`;
        // headers.Authorization = `eyJhbGciOiJSUzI1NiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICJFb2VnWDZfUk02VVE2eDFWRmZrSXk0eUNYODRlRkxDX09YbWNVUGpLaHI0In0.eyJleHAiOjE3NDQyMDYyNTksImlhdCI6MTc0NDE3MDI1OSwianRpIjoiNTUyMWNmYjEtN2UwYi00MTdiLTkzY2YtNmZlNjA3YzkyODQ4IiwiaXNzIjoiaHR0cDovL2tleWNsb2FrL3JlYWxtcy9DREQiLCJhdWQiOiJhY2NvdW50Iiwic3ViIjoiNmYxZTlkODMtZTJmOC00YjkzLWFmZmMtYWZjZWExNjlhYmRlIiwidHlwIjoiQmVhcmVyIiwiYXpwIjoicG9ydGFsIiwic2lkIjoiODZhYWEyMDYtOTBiNC00MmZlLThkZjktY2Y3OWIwY2VhZjhmIiwiYWNyIjoiMSIsImFsbG93ZWQtb3JpZ2lucyI6WyIvKiJdLCJyZWFsbV9hY2Nlc3MiOnsicm9sZXMiOlsib2ZmbGluZV9hY2Nlc3MiLCJ1bWFfYXV0aG9yaXphdGlvbiIsImRlZmF1bHQtcm9sZXMtY2RkIl19LCJyZXNvdXJjZV9hY2Nlc3MiOnsiYWNjb3VudCI6eyJyb2xlcyI6WyJtYW5hZ2UtYWNjb3VudCIsIm1hbmFnZS1hY2NvdW50LWxpbmtzIiwidmlldy1wcm9maWxlIl19fSwic2NvcGUiOiJvcGVuaWQgcHJvZmlsZSBlbWFpbCIsImVtYWlsX3ZlcmlmaWVkIjpmYWxzZSwibmFtZSI6InR0IHR0IiwicHJlZmVycmVkX3VzZXJuYW1lIjoidGVzdC4wOEBnbWFpbC5jb20iLCJnaXZlbl9uYW1lIjoidHQiLCJmYW1pbHlfbmFtZSI6InR0IiwiZW1haWwiOiJ0ZXN0LjA4QGdtYWlsLmNvbSJ9.Nw0YiBe_5RoRVCgvRJ2wPnIYkAvC6f9_ADY67QdoAPvSO_gAFclXn_17W-n2qQo1GZCPPUm1awop0QAhCiDXMrTBgNY43hzt0CMpft8e2VTBqS6fopLdv4-QV-_2aNg3yTwo52da5tqg5F4Jpnq7fwffONW90vHbntRxhRsJLdWFZ0hZbMEegMmtSnFGi5Z77AEpCwcSwPjZpan1F9wGXQr7DAmG8jgBFgKGmDVZa3J8oYHKrraJWgNFbaS9Mxxuv11akRDtsXDg_ZN6EC8YR1PcGGF-HyLTvug4Oc0xbN8NCFoRt1pjxI1uSmkanx8Caa_zPgkGQwatFILholZ34w`
      }
    }else {
      headers.Authorization = encodeBasicAuth(BASIC_USERNAME, BASIC_PASSWORD)
    }

    if (sessionToken) {
      headers.SessionToken = sessionToken;
    }

    if (token) {
      headers.token = token;
    }

    // Check if the data is FormData and set the correct Content-Type
    if (data instanceof FormData) {
      headers["Content-Type"] = "multipart/form-data";
    }

    const response: AxiosResponse<T> = await api({
      baseURL,
      method,
      url,
      data,
      headers,
      ...config,
    });

    return response.data;
  } catch (error) {
    console.error("API Request Error:", error);
    throw error;
  }
};
