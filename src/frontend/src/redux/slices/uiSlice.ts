import { type PayloadAction, createSlice } from "@reduxjs/toolkit";

interface ToastPayload {
  message: string;
  type: "success" | "error" | "info";
}

interface UiState {
  darkMode: boolean;
  isLoading: boolean;
  error: string | null;
  showToast: {
    message: string;
    type: "success" | "error" | "info";
    show: boolean;
  };
}

const storedDark = localStorage.getItem("dark_mode");

const initialState: UiState = {
  darkMode: storedDark === "true",
  isLoading: false,
  error: null,
  showToast: { message: "", type: "info", show: false },
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setDarkMode(state, action: PayloadAction<boolean>) {
      state.darkMode = action.payload;
      localStorage.setItem("dark_mode", String(action.payload));
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
    showToastMessage(state, action: PayloadAction<ToastPayload>) {
      state.showToast = { ...action.payload, show: true };
    },
    hideToast(state) {
      state.showToast.show = false;
    },
  },
});

export const {
  setDarkMode,
  setLoading,
  setError,
  showToastMessage,
  hideToast,
} = uiSlice.actions;
export default uiSlice.reducer;
