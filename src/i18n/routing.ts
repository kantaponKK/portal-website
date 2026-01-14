import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ["th", "en"],

  // Used when no locale matches
  defaultLocale: "th",
  localePrefix: 'always',
  pathnames: {
    // The key is the name of the route
    "/login": {
      en: "/login",
      th: "/login",
    },
    "/profile": {
      en: "/profile",
      th: "/profile",
    },
    "/home": {
      en: "/home",
      th: "/home",
    },
    "/about": {
      en: "/about",
      th: "/about",
    },
    "/services": {
      en: "/services",
      th: "/services",
    },
    "/services/data-development": {
      en: "/services/data-development",
      th: "/services/data-development",
    },
    "/services/data-decision": {
      en: "/services/data-decision",
      th: "/services/data-decision",
    },
    "/services/data-spatial": {
      en: "/services/data-spatial",
      th: "/services/data-spatial",
    },
    "/services/data-forecasting": {
      en: "/services/data-forecasting",
      th: "/services/data-forecasting",
    },
    "/services/api-service": {
      en: "/services/api-service",
      th: "/services/api-service",
    },
    "/services/api-service/[id]": {
      en: "/services/api-service/[id]",
      th: "/services/api-service/[id]",
    },
    "/services/api-service/[id]/[subId]": {
      en: "/services/api-service/[id]/[subId]",
      th: "/services/api-service/[id]/[subId]",
    },
    "/services/open-data": {
      en: "/services/open-data",
      th: "/services/open-data",
    },
    "/documents/news": {
      en: "/documents/news",
      th: "/documents/news",
    },
    "/documents/article": {
      en: "/documents/article",
      th: "/documents/article",
    },
    "/documents/manual": {
      en: "/documents/manual",
      th: "/documents/manual",
    },
    "/documents/infographic": {
      en: "/documents/infographic",
      th: "/documents/infographic",
    },
    "/developer": {
      en: "/developer",
      th: "/developer",
    },
    "/contact": {
      en: "/contact",
      th: "/contact",
    },
    "/search": {
      en: "/search",
      th: "/search",
    },
    "/register": {
      en: "/register",
      th: "/register",
    },
    "/register/consent": {
      en: "/register/consent",
      th: "/register/consent",
    },
    "/register/thaid": {
      en: "/register/thaid",
      th: "/register/thaid",
    },
    "/register/email": {
      en: "/register/email",
      th: "/register/email",
    },
    "/register/otp": {
      en: "/register/otp",
      th: "/register/otp",
    },
    "/register/information/agency": {
      en: "/register/information/agency",
      th: "/register/information/agency",
    },
    "/register/information/personal": {
      en: "/register/information/personal",
      th: "/register/information/personal",
    },
    "/register/information/coordinator": {
      en: "/register/information/coordinator",
      th: "/register/information/coordinator",
    },
    "/register/information/document": {
      en: "/register/information/document",
      th: "/register/information/document",
    },
    "/register/request-complete": {
      en: "/register/request-complete",
      th: "/register/request-complete",
    },
    "/register/password": {
      en: "/register/password",
      th: "/register/password",
    },
    "/register/complete": {
      en: "/register/complete",
      th: "/register/complete",
    },
  },
});
