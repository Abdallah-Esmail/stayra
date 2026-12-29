import { configureStore } from "@reduxjs/toolkit";
import authReducer from "@/redux/features/auth/authSlice";
import { authApi } from "@/redux/features/auth/authApi";
import { authListeners } from "@/redux/features/auth/authListeners";
import { roomsApi } from "@/redux/features/rooms/roomsApi";
import { bookingsApi } from "@/redux/features/bookings/bookingsApi";

export const makeStore = () => {
  
  return configureStore({
    reducer: {
      auth: authReducer,
      [authApi.reducerPath]: authApi.reducer,
      [roomsApi.reducerPath]: roomsApi.reducer,
      [bookingsApi.reducerPath]: bookingsApi.reducer,
    },

    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware()
        .concat(authApi.middleware, roomsApi.middleware, bookingsApi.middleware)
        .prepend(authListeners.middleware),
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
