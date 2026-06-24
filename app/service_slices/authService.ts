import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { COMMON_API_URL } from "../common_constants/appContant";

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
  baseQuery: fetchBaseQuery({ baseUrl: COMMON_API_URL + "auth/me" }),
  endpoints: (builder) => ({
    getUserDetails: builder.query({
      query: (credentials) => ({
        url: "",
        method: "GET",
        headers: {
          Authorization: `Bearer ${credentials.token}`,
        },
      }),
    }),
  }),
});

export const refreshAuthTokenService = createApi({
  reducerPath: "refreshAuthTokenService",
  baseQuery: fetchBaseQuery({ baseUrl: COMMON_API_URL + "auth/refresh" }),
  endpoints: (builder) => ({
    refreshToken: builder.mutation({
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
