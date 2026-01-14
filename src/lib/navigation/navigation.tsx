//types
export enum NavigationType {
  LOGIN = "LOGIN",
  REGISTER = "REGISTER",
  CHANGE_PASSWORD = "CHANGE_PASSWORD",
  FORGET_PASSWORD = "FORGET_PASSWORD",
  OTP = "OTP",
  HOME = "HOME",
  CDD_BIG_DATA = "CDD_BIG_DATA",
  REQUEST_DATA = "REQUEST_DATA",
  DATA_DEVELOPMENT = "DATA_DEVELOPMENT",
  DATA_DECISION = "DATA_DECISION",
  DATA_SPATIAL = "DATA_SPATIAL",
  DATA_FORECASTING = "DATA_FORECASTING",
  API_SERVICE = "API_SERVICE",
  DATA_SERVICE = "DATA_SERVICE",
  FOUR_DIMENSION = "FOUR_DIMENSION",
  USER_MANAGEMENT = "USER_MANAGEMENT",
  DEVELOPER = "DEVELOPER",
}

//variables
export const navigationWithoutPageLayout = [
  NavigationType.LOGIN,
  NavigationType.REGISTER,
  NavigationType.CHANGE_PASSWORD,
  NavigationType.OTP,
  NavigationType.FORGET_PASSWORD,
  NavigationType.DEVELOPER,
  "/login",
  "/register",
  "/change-password",
  "/otp",
  "/forget-password",
];

//functions
export const navToPathname: { [key in NavigationType]: string } = {
  [NavigationType.HOME]: "/home",
  [NavigationType.LOGIN]: "/login",
  [NavigationType.REGISTER]: "/REGISTER",
  [NavigationType.CHANGE_PASSWORD]: "/change-password",
  [NavigationType.FORGET_PASSWORD]: "/forget-password",
  [NavigationType.OTP]: "/otp",
  [NavigationType.CDD_BIG_DATA]: "/cdd-big-data",
  [NavigationType.REQUEST_DATA]: "/request-data",
  [NavigationType.DATA_DEVELOPMENT]: "/services/data-development",
  [NavigationType.DATA_DECISION]: "/services/data-decision",
  [NavigationType.DATA_SPATIAL]: "/services/data-spatial",
  [NavigationType.DATA_FORECASTING]: "/services/data-forecasting",
  [NavigationType.API_SERVICE]: "/services/api-service",
  [NavigationType.DATA_SERVICE]: "/services/data-service",
  [NavigationType.FOUR_DIMENSION]: "/four-dimension",
  [NavigationType.DEVELOPER]: "/developer",
  [NavigationType.USER_MANAGEMENT]: "/user-management",
};

export const pathnameToNav: { [key: string]: NavigationType } = {
  "/login": NavigationType.LOGIN,
  "/home": NavigationType.HOME,
  "/register": NavigationType.REGISTER,
  "/change-password": NavigationType.CHANGE_PASSWORD,
  "/forget-password": NavigationType.FORGET_PASSWORD,
  "/otp": NavigationType.OTP,
  "/cdd-big-data": NavigationType.CDD_BIG_DATA,
  "/request-data": NavigationType.REQUEST_DATA,
  "/services/data-development": NavigationType.DATA_DEVELOPMENT,
  "/services/data-decision": NavigationType.DATA_DECISION,
  "/services/data-spatial": NavigationType.DATA_SPATIAL,
  "/services/data-forecasting": NavigationType.DATA_FORECASTING,
  "/services/api-service": NavigationType.API_SERVICE,
  "/services/data-service": NavigationType.DATA_SERVICE,
  "/four-dimension": NavigationType.FOUR_DIMENSION,
  "/user-management": NavigationType.USER_MANAGEMENT,
  "/developer": NavigationType.DEVELOPER,
};


export const getNavigationType = (pathname: string): NavigationType => {
  const basePath = pathname.replace(/^\/(en|th)/, '');
  return pathnameToNav[basePath];
};

export function hasNavigationPageLayout(pathname: string): boolean {
  const basePath = pathname.replace(/^\/(en|th)/, ''); // Remove language prefixes
  return !navigationWithoutPageLayout.some((path) => basePath.startsWith(path));
}