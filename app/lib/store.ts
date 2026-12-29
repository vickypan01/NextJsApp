import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import {
  refreshAuthTokenService,
  userAuthenticationServices,
  userAuthService,
} from "../service_slices/authService";
// import authSlice from "../service_slices/authenticasionDetails";
import { dashboardApiDetailsService } from "../service_slices/dashboard_api_details";
import authReducer from "./authSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [userAuthService.reducerPath]: userAuthService.reducer,
    [userAuthenticationServices.reducerPath]:
      userAuthenticationServices.reducer,
    [refreshAuthTokenService.reducerPath]: refreshAuthTokenService.reducer,
    [dashboardApiDetailsService.reducerPath]:
      dashboardApiDetailsService.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(userAuthService.middleware)
      .concat(userAuthenticationServices.middleware)
      .concat(refreshAuthTokenService.middleware)
      .concat(dashboardApiDetailsService.middleware),
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
