import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { RouterProvider } from "react-router";
import router from "./routes/AppRoutes.jsx";

import { Provider } from "react-redux";
import store from "./redux/store.js";
import theme from "./theme/theme.js"
import { CssBaseline, ThemeProvider } from "@mui/material";
import GlobalLoader from "./common/Loader.jsx";
import App from "./App.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>
);