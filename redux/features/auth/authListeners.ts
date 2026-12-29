import { createListenerMiddleware } from "@reduxjs/toolkit";
import Cookies from "js-cookie";

import { setCredentials } from "./authSlice";

export const authListeners = createListenerMiddleware();

authListeners.startListening({
  actionCreator: setCredentials,

  effect: (action) => {
    const { token } = action.payload;

    if (token) {
      Cookies.set("token", token, {
        expires: 7,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
      });
    }
  },
});
