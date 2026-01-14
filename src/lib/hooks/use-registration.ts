import { useState, useEffect, useCallback } from "react";
import { apiRequest } from "../utils/api";
import { ENDPOINT } from "../constants/api";
import { useAtom } from "jotai";
import { registerSessionAtom } from "../atoms/register-session";
import { clear } from "console";
import { DocumentFiles } from "../models/document-files";
import { url } from "inspector";

interface Options {
  autoFetch?: boolean;
}

interface EmailData {
  email: string;
}

interface OtpData {
  pin: string;
}

export interface AgencyData {
  agencyType: string;
  ministry?: string;
  agencyName?: string;
  companyTaxId?: string;
}

interface PersonalData {
  phoneNumber: string;
  agencyPhoneNumber: string;
  internalContactNumber?: string;
  isDeveloper: boolean;
}

interface CoordinatorData {
  isUserIsCoordinator: boolean;
  coordinatorName?: string;
  coordinatorLastName?: string;
  coordinatorId?: string;
  coordinatorEmail?: string;
  coordinatorPhoneNumber?: string;
}

interface PasswordData {
  password: string;
  token?: string;
}

export const useRegistration = <T>({
  // url: string,
  // method: "GET" | "POST" | "PUT" | "DELETE",
  // options?: { data?: unknown },
  // auth: boolean = true,
  autoFetch = false,
}: Options) => {
  const [data, setData] = useState<T | null>(null);
  const [registerSession, setRegisterSession] = useAtom(registerSessionAtom);
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const domain = process.env.NEXT_PUBLIC_REGISTRATION_API_URL;

  // Sync with localStorage on changes
  useEffect(() => {
    if (registerSession) {
      localStorage.setItem("registerSession", JSON.stringify(registerSession));
    }
  }, [registerSession]);

  const clearRegisterSession = () => {
    setRegisterSession(null);
    localStorage.removeItem("registerSession");
  };

  const createSession = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiRequest<ApiResponse>({
        method: ENDPOINT.register.createSession.method,
        url: domain + ENDPOINT.register.createSession.url,
      });
      if (response) {
        setRegisterSession(response.results); // Store `response.results` in state
        localStorage.setItem(
          "registerSession",
          JSON.stringify(response.results)
        ); // Persist session
        return response.results; // Return the result if successful
      } else {
        throw new Error("errorOccurPleaseTryAgain");
      }
    } catch (err: any) {
      if (err?.response?.status === undefined) {
        setError("serverIsnotresponsePleaseTryAgain");
      } else {
        if (err.response.status === 400) {
          if (err.response.data.message === "Session id not found") {
            setError("timeouted");
          } else {
            setError("detailIsIncorrect");
          }
        } else {
          setError("errorOccurPleaseTryAgain");
        }
      }
    }
  }, [registerSession]);

  // Function to manually trigger API request
  const getSession = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiRequest<ApiResponse>({
        baseURL: domain,
        method: ENDPOINT.register.getSession.method,
        url: ENDPOINT.register.getSession.url + registerSession?.sessionId,
        sessionToken: registerSession?.sessionToken,
      });
      if (response) {
        setSession(response.results);
        return response.results;
      } else {
        throw new Error("errorOccurPleaseTryAgain");
      }
    } catch (err: any) {
      if (err?.response?.status === undefined) {
        setError("serverIsnotresponsePleaseTryAgain");
      } else {
        if (err.response.status === 400) {
          if (err.response.data.message === "Session id not found") {
            setError("timeouted");
          } else {
            setError("detailIsIncorrect");
          }
        } else {
          setError("errorOccurPleaseTryAgain");
        }
      }
    } finally {
      setLoading(false);
    }
    // }, [url, method, options, auth]);
  }, []);

  // Function to add new data (POST)
  const postEmail = useCallback(async (data: EmailData) => {
    setLoading(true);
    clearRegisterSession();
    setError(null);
    try {
      const response = await apiRequest<ApiResponse>({
        method: ENDPOINT.register.postEmail.method,
        url: domain + ENDPOINT.register.postEmail.url +
          registerSession?.sessionId + ENDPOINT.register.postEmail.extendUrl,
        data: data, // The data to be sent in the request body
        sessionToken: registerSession?.sessionToken,
      });
      if (response) {
        //add email and ref to registerSession
        const registerSessionTemp = {
          ...registerSession,
          email: data.email,
          ref: response.results.ref,
          sessionId: registerSession?.sessionId || "",
          sessionToken: registerSession?.sessionToken || "",
          url: registerSession?.url || "",
        };
        setRegisterSession(registerSessionTemp); // Store `response.results` in state

        localStorage.setItem(
          "registerSession",
          JSON.stringify(registerSessionTemp)
        ); // Persist session
        return response.results; // Return the result if successful
      } else {
        throw new Error("errorOccurPleaseTryAgain");
      }
    } catch (err: any) {
      if (err?.response?.status === undefined) {
        setError("serverIsnotresponsePleaseTryAgain");
      } else if (err.response.status === 400) {
        setError("emailisalreadyregistered");
      } else {
        setError("errorOccurPleaseTryAgain");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  // Function to add new data (POST)
  const postOtp = useCallback(
    async (data: OtpData) => {
      setLoading(true);
      setError(null);
      try {
        const response = await apiRequest<ApiResponse>({
          method: ENDPOINT.register.postOtp.method,
          url:
            domain +
            ENDPOINT.register.postOtp.url +
            registerSession?.sessionId +
            ENDPOINT.register.postOtp.extendUrl,
          data: { pin: data.pin, ref: registerSession?.ref },
          sessionToken: registerSession?.sessionToken,
        });

        if (response) {
          setData(response.results);
          return response.results;
        }
      } catch (err: any) {
        if (err?.response?.status === undefined) {
          setError("serverIsnotresponsePleaseTryAgain");
        } else if (err.response.status === 400) {
          if (err.response.data.message === "Session id not found") {
            setError("timeouted");
          } else if (err.response.data.message === "Invalid OTP") {
            setError("invalidOTP");
          } else {
            setError("detailIsIncorrect");
          }
        } else {
          setError("errorOccurPleaseTryAgain");
        }
      } finally {
        setLoading(false);
      }
    },
    [registerSession]
  );

  const resendOtp = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiRequest<ApiResponse>({
        method: ENDPOINT.register.getOtp.method,
        url:
          domain +
          ENDPOINT.register.getOtp.url +
          registerSession?.sessionId +
          ENDPOINT.register.getOtp.extendUrl,
        sessionToken: registerSession?.sessionToken,
      });

      if (response) {
        if (registerSession?.sessionId) {
          const registerSessionTemp = { ...registerSession };
          registerSessionTemp.ref = response.results.ref;
          setRegisterSession(registerSessionTemp);
          localStorage.setItem(
            "registerSession",
            JSON.stringify(registerSessionTemp)
          );
        } else {
          throw new Error("Session ID is undefined");
        }
        return response.results;
      }
    } catch (err: any) {
      if (err?.response?.status === undefined) {
        setError("serverIsnotresponsePleaseTryAgain");
      } else if (err.response.status === 400) {
        if (err.response.data.message === "Session id not found") {
          setError("timeouted");
        } else {
          setError("invalidOTP");
        }
      } else {
        setError("errorOccurPleaseTryAgain");
      }
    } finally {
      setLoading(false);
    }
  }, [registerSession]);

  const postAgency = useCallback(async (data: AgencyData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiRequest<ApiResponse>({
        method: ENDPOINT.register.postAgency.method,
        url:
          domain +
          ENDPOINT.register.postAgency.url +
          registerSession?.sessionId +
          ENDPOINT.register.postAgency.extendUrl,
        data: data,
        sessionToken: registerSession?.sessionToken,
      });

      if (response) {
        setData(response.results);
        return response.results;
      }
    } catch (err: any) {
      if (err?.response?.status === undefined) {
        setError("serverIsnotresponsePleaseTryAgain");
      } else if (err.response.status === 400) {
        if (err.response.data.message === "Session id not found") {
          setError("timeouted");
        } else {
          setError("detailIsIncorrect");
        }
      } else {
        setError("errorOccurPleaseTryAgain");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const postPersonal = useCallback(async (data: PersonalData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiRequest<ApiResponse>({
        method: ENDPOINT.register.postPersonal.method,
        url:
          domain +
          ENDPOINT.register.postPersonal.url +
          registerSession?.sessionId +
          ENDPOINT.register.postPersonal.extendUrl,
        data: data,
        sessionToken: registerSession?.sessionToken,
      });

      if (response) {
        setData(response.results);
        return response.results;
      }
    } catch (err: any) {
      if (err?.response?.status === undefined) {
        setError("serverIsnotresponsePleaseTryAgain");
      } else if (err.response.status === 400) {
        if (err.response.data.message === "Session id not found") {
          setError("timeouted");
        } else {
          setError("detailIsIncorrect");
        }
      } else {
        setError("errorOccurPleaseTryAgain");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const postCoordinator = useCallback(async (data: CoordinatorData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiRequest<ApiResponse>({
        method: ENDPOINT.register.postCoordinator.method,
        url:
          domain +
          ENDPOINT.register.postCoordinator.url +
          registerSession?.sessionId +
          ENDPOINT.register.postCoordinator.extendUrl,
        data: data,
        sessionToken: registerSession?.sessionToken,
      });

      if (response) {
        setData(response.results);
        return response.results;
      }
    } catch (err: any) {
      if (err?.response?.status === undefined) {
        setError("serverIsnotresponsePleaseTryAgain");
      } else if (err.response.status === 400) {
        if (err.response.data.message === "Session id not found") {
          setError("timeouted");
        } else {
          setError("detailIsIncorrect");
        }
      } else {
        setError("errorOccurPleaseTryAgain");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const postDocument = useCallback(async (data: { files: DocumentFiles }) => {
    setLoading(true);
    setError(null);

    const formData = new FormData();
    Object.entries(data.files).forEach(([key, file]) => {
      if (file) {
        formData.append(key, file);
      }
    });

    try {
      const response = await apiRequest<ApiResponse>({
        method: ENDPOINT.register.postDocument.method,
        url:
          domain +
          ENDPOINT.register.postDocument.url +
          registerSession?.sessionId +
          ENDPOINT.register.postDocument.extendUrl,
        data: formData,
        sessionToken: registerSession?.sessionToken,
      });

      if (response) {
        setData(response.results);
        return response.results;
      }
    } catch (err: any) {
      if (err?.response?.status === undefined) {
        setError("fileIsToolargeOrserverIsnotresponse");
      } else if (err.response.status === 400) {
        if (err.response.data.message === "Session id not found") {
          setError("timeouted");
        } else {
          setError("detailIsIncorrect");
        }
      } else {
        setError("errorOccurPleaseTryAgain");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const postPasswordWithSession = useCallback(async (data: PasswordData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiRequest<ApiResponse>({
        method: ENDPOINT.register.postPasswordWithSession.method,
        url:
          domain +
          ENDPOINT.register.postPasswordWithSession.url +
          registerSession?.sessionId +
          ENDPOINT.register.postPasswordWithSession.extendUrl,
        data: { password: data.password }, // The data to be sent in the request body
        sessionToken: registerSession?.sessionToken,
      });
      if (response) {
        setData(response.results);
        return response.results;
      }
    } catch (err: any) {
      if (err?.response?.status === undefined) {
        setError("serverIsnotresponsePleaseTryAgain");
      } else if (err.response.status === 400) {
        if (err.response.data.message === "Session id not found") {
          setError("timeouted");
        } else {
          setError("detailIsIncorrect");
        }
      } else {
        setError("serverIsnotresponsePleaseTryAgain");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  // Function to add new data (POST)
  const postPassword = useCallback(async (data: PasswordData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiRequest<ApiResponse>({
        method: ENDPOINT.register.postPassword.method,
        url: domain + ENDPOINT.register.postPassword.url,
        data: { password: data.password }, // The data to be sent in the request body
        token: data.token,
      });
      if (response) {
        // setData(response.results);
        return response;
      }
    } catch (err: any) {
      if (err?.response?.status === undefined) {
        setError("serverIsnotresponsePleaseTryAgain");
      } else if (err.response.status === 400) {
        if (err.response.data.message === "Session id not found") {
          setError("timeouted");
        } else {
          setError("detailIsIncorrect");
        }
      } else {
        setError("errorOccurPleaseTryAgain");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  // useEffect(() => {
  //   if (autoFetch) {
  //     fetchData();
  //   }
  //   fetchData();
  // }, [url, method, JSON.stringify(options), auth]); // ✅ Prevents infinite loop

  // Automatically fetch data on mount if autoFetch is true
  useEffect(() => {
    if (autoFetch) {
      getSession();
    }
  }, [getSession, autoFetch]);

  return {
    data,
    loading,
    session,
    registerSession,
    error,
    createSession,
    refetch: getSession,
    getSession,
    postEmail,
    postOtp,
    resendOtp,
    postAgency,
    postPersonal,
    postCoordinator,
    postDocument,
    postPassword,
    postPasswordWithSession,
  };
};
