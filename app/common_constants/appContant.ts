export const USER_PRIVILADGE = {
  haveAccess: "HAVE_FULL_ACCESS",
  notAllowed: "NOT_ACCESS_ALLOWED",
  onlyView: "ONLY_VIEW_ACCESS",
} as const;

export const MARKET_PLACE_API_KEY = "5226123ee4c509da860cd4488a9bfcdb";
export const ALPHA_VANTAGE_API_KEY = "NMEZG46IKLX4V03L";

export const SESSION_TIMEOUT = 5 * 60 * 1000; // 5 minutes in milliseconds
export const SESSION_WARNING_TIME = 2 * 60 * 1000; // 2 minutes

export const MILLISECONDS_PER_SECOND = 1000;
export const SECONDS_PER_MINUTE = 60;
export const MINUTES_PER_HOUR = 60;
export const HOURS_PER_DAY = 24;
export const DAYS_PER_MONTH = 30;
export const DAYS_PER_WEEK = 7;

export const ACCESS_TOKEN_EXPIRY =
  15 * MINUTES_PER_HOUR * MILLISECONDS_PER_SECOND; // 15 hours

export const REFRESH_TOKEN_EXPIRY =
  DAYS_PER_WEEK * HOURS_PER_DAY * MINUTES_PER_HOUR * MILLISECONDS_PER_SECOND; // 7 days

export const ERROR_MESSAGES = {
  NETWORK: "Network error. Please try again later.",
  UNAUTHORIZED: "You are not authorized.",
};

export const COMMON_API_URL = "https://dummyjson.com/";
export const COMMON_API_ENDPOINTS_01 = "https://www.alphavantage.co/";
