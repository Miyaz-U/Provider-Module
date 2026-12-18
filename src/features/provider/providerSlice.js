import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as providerService from "./providerService";

// ---------- Async Thunks ----------

export const fetchProviderProfile = createAsyncThunk(
  "provider/fetchProfile",
  async () => {
    return await providerService.getProviderProfile();
  }
);

export const saveProviderProfile = createAsyncThunk(
  "provider/saveProfile",
  async (updatedFields) => {
    return await providerService.updateProviderProfile(updatedFields);
  }
);

export const fetchProviderServices = createAsyncThunk(
  "provider/fetchServices",
  async () => {
    return await providerService.getProviderServices();
  }
);

export const createService = createAsyncThunk(
  "provider/createService",
  async (newService) => {
    return await providerService.addService(newService);
  }
);

export const editService = createAsyncThunk(
  "provider/editService",
  async ({ serviceId, updatedFields }) => {
    return await providerService.updateService(serviceId, updatedFields);
  }
);

export const removeService = createAsyncThunk(
  "provider/removeService",
  async (serviceId) => {
    return await providerService.deleteService(serviceId);
  }
);

export const fetchProviderBookings = createAsyncThunk(
  "provider/fetchBookings",
  async () => {
    return await providerService.getProviderBookings();
  }
);

export const changeBookingStatus = createAsyncThunk(
  "provider/changeBookingStatus",
  async ({ bookingId, newStatus }) => {
    return await providerService.updateBookingStatus(bookingId, newStatus);
  }
);

export const fetchAvailability = createAsyncThunk(
  "provider/fetchAvailability",
  async () => {
    return await providerService.getAvailability();
  }
);

export const saveAvailability = createAsyncThunk(
  "provider/saveAvailability",
  async ({ day, updatedFields }) => {
    return await providerService.updateAvailability(day, updatedFields);
  }
);

export const fetchProviderReviews = createAsyncThunk(
  "provider/fetchReviews",
  async () => {
    return await providerService.getProviderReviews();
  }
);

// ---------- Slice ----------

const initialState = {
  profile: null,
  services: [],
  bookings: [],
  availability: [],
  reviews: [],
  loading: false,
  error: null
};

const providerSlice = createSlice({
  name: "provider",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Profile
      .addCase(fetchProviderProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProviderProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
      })
      .addCase(fetchProviderProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(saveProviderProfile.fulfilled, (state, action) => {
        state.profile = action.payload;
      })

      // Services
      .addCase(fetchProviderServices.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProviderServices.fulfilled, (state, action) => {
        state.loading = false;
        state.services = action.payload;
      })
      .addCase(fetchProviderServices.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(createService.fulfilled, (state, action) => {
        state.services.push(action.payload);
      })
      .addCase(editService.fulfilled, (state, action) => {
        const index = state.services.findIndex((s) => s.id === action.payload.id);
        if (index !== -1) state.services[index] = action.payload;
      })
      .addCase(removeService.fulfilled, (state, action) => {
        state.services = state.services.filter((s) => s.id !== action.payload);
      })

      // Bookings
      .addCase(fetchProviderBookings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProviderBookings.fulfilled, (state, action) => {
        state.loading = false;
        state.bookings = action.payload;
      })
      .addCase(fetchProviderBookings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(changeBookingStatus.fulfilled, (state, action) => {
        const index = state.bookings.findIndex((b) => b.id === action.payload.id);
        if (index !== -1) state.bookings[index] = action.payload;
      })

      // Availability
      .addCase(fetchAvailability.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAvailability.fulfilled, (state, action) => {
        state.loading = false;
        state.availability = action.payload;
      })
      .addCase(fetchAvailability.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(saveAvailability.fulfilled, (state, action) => {
        state.availability = action.payload;
      })

      // Reviews
      .addCase(fetchProviderReviews.fulfilled, (state, action) => {
        state.reviews = action.payload;
      });
  },
});

export default providerSlice.reducer;