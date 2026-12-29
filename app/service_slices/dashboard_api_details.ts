import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { COMMON_API_ENDPOINTS_01 } from "@/common_constants/appContant";

export interface CryptoTimeSeries {
  "1. open": string;
  "2. high": string;
  "3. low": string;
  "4. close": string;
  "5. volume": string;
}

export interface DashboardApiDetailsResponse {
  "Meta Data": Record<string, string>;
  "Time Series Crypto (5min)": Record<string, CryptoTimeSeries>;
}

export const dashboardApiDetailsService = createApi({
  reducerPath: "dashboardApiDetailsService",

  baseQuery: fetchBaseQuery({
    baseUrl: COMMON_API_ENDPOINTS_01,
  }),

  endpoints: (builder) => ({
    getDashboardApiDetails: builder.query<DashboardApiDetailsResponse, void>({
      query: () => ({
        url: "query",
        method: "GET",
        params: {
          function: "CRYPTO_INTRADAY",
          symbol: "ETH",
          market: "USD",
          interval: "5min",
          apikey: "demo",
        },
      }),
    }),
  }),
});

export const { useGetDashboardApiDetailsQuery } = dashboardApiDetailsService;
