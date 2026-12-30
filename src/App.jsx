import react from "react";
import "./index.css";
import { ThemeProvider } from "@emotion/react";
import { CssBaseline } from "@mui/material";
import { RouterProvider } from "react-router";
import theme from "./theme/theme";
import router from "./routes/AppRoutes";
import { useSelector } from "react-redux";
import GlobalLoader from "./common/Loader";

function App() {
  const { loading } = useSelector((state) => state.products);

  return (
    <>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <GlobalLoader open={loading} />
        <RouterProvider router={router} />
      </ThemeProvider>
    </>
  );
}

export default App;
