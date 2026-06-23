import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { COMMON_API_URL } from "../common_constants/appContant";

export interface LoginCredentials {
  username: string;
  password: string;
}

export const userAuthService = createApi({
  reducerPath: "authService",
  baseQuery: fetchBaseQuery({ baseUrl: COMMON_API_URL + "auth/login" }),
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (credentials) => ({
        url: "",
        method: "POST",
        body: credentials,
      }),
    }),
  }),
});

export const { useLoginMutation } = userAuthService;
