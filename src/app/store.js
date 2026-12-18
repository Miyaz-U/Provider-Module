// Temporary LOCAL store for previewing the Provider module independently.
// When merged into the real team project, this file will be discarded —
// providerSlice.js will instead be registered inside the real
// src/store/store.js alongside authSlice, servicesSlice, bookingsSlice, etc.

import { configureStore } from "@reduxjs/toolkit";
import providerReducer from "../features/provider/providerSlice";

export const store = configureStore({
  reducer: {
    provider: providerReducer,
  },
});