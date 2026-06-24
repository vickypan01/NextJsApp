import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import {
  refreshAuthTokenService,
  userAuthenticationServices,
  userAuthService,
} from "../service_slices/authService";

export const store = configureStore({
  reducer: {
    [userAuthService.reducerPath]: userAuthService.reducer,
    [userAuthenticationServices.reducerPath]:
      userAuthenticationServices.reducer,
    [refreshAuthTokenService.reducerPath]: refreshAuthTokenService.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(userAuthService.middleware)
      .concat(userAuthenticationServices.middleware)
      .concat(refreshAuthTokenService.middleware),
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
