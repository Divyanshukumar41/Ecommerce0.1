
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { commonApi } from "../../services/commonApi";

// Async Thunk
export const loginfetched = createAsyncThunk(
  "auth/login",
  async (formData, { rejectWithValue }) => {
    try {
      const obj = {
        method: "post",
        url: "/auth/login",
        data: formData
      }
      const response = await commonApi(obj);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Login failed"
      );
    }
  }
);

// Initial State
const initialState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

// Login Slice
const loginSlice = createSlice({
  name: "login",
  initialState,

  reducers: {
    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
    },

    clearError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // Pending
      .addCase(loginfetched.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // Fulfilled
      .addCase(loginfetched.fulfilled, (state, action) => {
        state.loading = false;

        state.user = action.payload.data.user;
        state.accessToken = action.payload.data.accessToken;
        state.refreshToken = action.payload.data.refreshToken;
        state.isAuthenticated = true;
        state.error = null;
      })

      // Rejected
      .addCase(loginfetched.rejected, (state, action) => {
        state.loading = false;
        state.isAuthenticated = false;
        state.error = action.payload || action.error.message;
      });
  },
});

export const { logout, clearError } = loginSlice.actions;

export default loginSlice.reducer;
