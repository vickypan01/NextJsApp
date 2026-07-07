import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { COMMON_API_URL } from "../common_constants/appContant";
import type { RootState } from "../lib/store";

export interface LoginCredentials {
  username: string;
  password: string;
}
export interface LoginResponse {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  accessToken: string;
  refreshToken: string;
}

export interface UserDetailsResponse {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface RefreshTokenResponse {
  accessToken: string;
  refreshToken: string;
}

const baseQuery = fetchBaseQuery({
  baseUrl: COMMON_API_URL,
  credentials: "include",

  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.accessToken;

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    return headers;
  },
});

export const userAuthService = createApi({
  reducerPath: "userAuthService",
  baseQuery: fetchBaseQuery({
    baseUrl: COMMON_API_URL + "auth/login",
  }),
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginCredentials>({
      query: (credentials) => ({
        url: "",
        method: "POST",
        body: credentials,
      }),
    }),
  }),
});

export const userAuthenticationServices = createApi({
  reducerPath: "userAuthenticationServices",
  baseQuery: fetchBaseQuery({
    baseUrl: COMMON_API_URL + "auth/me",

    credentials: "include",

    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.accessToken;

      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }

      return headers;
    },
  }),

  endpoints: (builder) => ({
    getUserDetails: builder.query<UserDetailsResponse, void>({
      query: () => ({
        url: "",
        method: "GET",
      }),
    }),
  }),
});

export const refreshAuthTokenService = createApi({
  reducerPath: "refreshAuthTokenService",
  baseQuery: fetchBaseQuery({
    baseUrl: COMMON_API_URL + "auth/refresh",
  }),
  endpoints: (builder) => ({
    refreshToken: builder.mutation<RefreshTokenResponse, RefreshTokenRequest>({
      query: (credentials) => ({
        url: "",
        method: "POST",
        body: credentials,
      }),
    }),
  }),
});

export const { useLoginMutation } = userAuthService;
export const { useGetUserDetailsQuery } = userAuthenticationServices;
export const { useRefreshTokenMutation } = refreshAuthTokenService;
