import { routing } from "@/i18n/routing";
import { NavigationType, navToPathname } from "./navigation/navigation";
import path from "path";

export const SIDEBAR = {
  drawerWidth: 304,
  appBarHeight: 90,
};
export const appBarList = [
  {
    name: "home",
    icon: "/images/menu/burger-menu/home.png",
    pathname: routing.pathnames["/home"],
  },
  {
    name: "about",
    icon: "/images/menu/burger-menu/about.png",
    pathname: routing.pathnames["/about"],
  },
  {
    name: "services",
    icon: "/images/menu/burger-menu/services.png",
    pathname: routing.pathnames["/services"],
    submenu: [
      {
        name: "dataDevelopment",
        pathname: routing.pathnames["/services/data-development"],
      },
      {
        name: "dataDecision",
        pathname: routing.pathnames["/services/data-decision"],
      },
      {
        name: "dataSpatial",
        pathname: routing.pathnames["/services/data-spatial"],
      },
      {
        name: "dataForecasting",
        pathname: routing.pathnames["/services/data-forecasting"],
      },
      {
        name: "apiService",
        pathname: routing.pathnames["/services/api-service"],
      },
      {
        name: "openData",
        pathname: routing.pathnames["/services/open-data"],
      },
    ]
  },
  {
    name: "publicationDocuments",
    icon: "/images/menu/burger-menu/document.png",
    submenu: [
      {
        name: "news",
        pathname: routing.pathnames["/documents/news"],
      },
      {
        name: "article",
        pathname: routing.pathnames["/documents/article"],
      },
      {
        name: "manual",
        pathname: routing.pathnames["/documents/manual"],
      },
      {
        name: "infographic",
        pathname: routing.pathnames["/documents/infographic"],
      },
    ]
  },
  {
    name: "contact",
    icon: "/images/menu/burger-menu/contact.png",
    pathname: routing.pathnames["/contact"],
  }
];

export function comparePathnames(
  pagePathname: string,
  sidebarPathname: string
): boolean {
  pagePathname = pagePathname.replace(/^\/(en|th)/, ""); //remove locale
  if (sidebarPathname) {
    if (sidebarPathname === navToPathname[NavigationType.HOME]) {
      // Dashboard
      return pagePathname === sidebarPathname;
    } else {
      // Other than Dashboard
      return pagePathname.startsWith(sidebarPathname);
    }
  } else {
    return false;
  }
}

export function comparePathnamesToFontWeight(
  pagePathname: string,
  sidebarPathname: string
): string {
  return comparePathnames(pagePathname, sidebarPathname) ? "600" : "600";
}

export function comparePathnamesToFontColor(
  pagePathname: string,
  sidebarPathname: string
): string {
  return comparePathnames(pagePathname, sidebarPathname)
    ? "#2B3674"
    : "#FFFFFF";
}

export function comparePathnamesToBackground(
  pagePathname: string,
  sidebarPathname: string
): string {
  console.log(pagePathname, sidebarPathname);
  return comparePathnames(pagePathname, sidebarPathname)
    ? "white"
    : "primary.main";
}
