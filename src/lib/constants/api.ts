import { extend } from "dayjs";

export const ENDPOINT = {
  authen: {
    login: {
      url: "/api/login",
      method: "POST",
    },
    logout: {
      url: "/api/logout",
      method: "POST",
    },
    refreshTokern: {
      url: "/api/refresh-token",
      method: "POST",
    },
    forgotPassword: {
      url: "/api/forgot-password",
      method: "POST",
    },
    changePassword: {
      url: "/change-password",
      method: "PUT",
    },
  },
  user: {
    getProfile: {
      url: "/api/me",
      method: "GET",
    },
  },
  register: {
    createSession: {
      url: "/registrations",
      method: "POST",
    },
    getSession: {
      url: "/registrations/",
      method: "GET",
    },
    postEmail: {
      url: "/registrations/",
      extendUrl: "/email",
      method: "POST",
    },
    postOtp: {
      url: "/registrations/",
      extendUrl: "/otp",
      method: "POST",
    },
    getOtp: {
      url: "/registrations/",
      extendUrl: "/otp-resend",
      method: "GET",
    },
    postPasswordWithSession: {
      url: "/registrations/",
      extendUrl: "/fill-password",
      method: "POST",
    },
    postPassword: {
      url: "/registrations/fill-password",
      method: "POST",
    },
    postAgency: {
      url: "/registrations/",
      extendUrl: "/agency-details",
      method: "POST",
    },
    postPersonal: {
      url: "/registrations/",
      extendUrl: "/personal-details",
      method: "POST",
    },
    postCoordinator: {
      url: "/registrations/",
      extendUrl: "/coordinator-details",
      method: "POST",
    },
    postDocument: {
      url: "/registrations/",
      extendUrl: "/documents",
      method: "POST",
    },
  },
  visitorCount: {
    getVisitorCount: {
      url: "/user/visitor",
      method: "GET",
    },
  },
  apiData: {
    getApi: {
      url: "/api-data",
      method: "GET",
    },
    getApiCategory: {
      url: "/api-data",
      method: "GET",
    },
    getApiOpenApi: {
      url: "/api-data/open-api",
      method: "GET",
    },
    getProfile: {
      url: "/user/me",
      method: "GET",
    },
    getApiList: {
      url: "/api-data/open-api",
      method: "GET",
    },
    getApiDetail: {
      url: "/api-data/",
      method: "GET",
    },
  },
  usermange: {
    getLog: {
      url: "/api/log",
      method: "GET",
    },
    getDetail: {
      url: "/api/detail",
      method: "GET",
    },
  }
};
