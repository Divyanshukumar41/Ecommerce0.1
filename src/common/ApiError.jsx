import { Button, Stack, Typography } from "@mui/material";
import WifiOffIcon from "@mui/icons-material/WifiOff";
import RefreshIcon from "@mui/icons-material/Refresh";

const ApiError = ({
  onRetry,
  message = "Something went wrong. Please try again.",
  retrying = false,
}) => {
  return (
    <Stack
      width="100%"
      minHeight="100vh"
      alignItems="center"
      justifyContent="center"
      spacing={2}
      sx={{
        textAlign: "center",
        marginTop: "120px",
        px: 2,
        py: 4,
        boxSizing: "border-box",
      }}x
    >
      {/* <WifiOffIcon
        sx={{
          fontSize: { xs: 50, sm: 65 },
          color: "text.secondary",
        }}
      /> */}

      <Typography variant="h5" fontWeight={600} fontSize={{ xs: 20, sm: 24 }}>
        Oops! Something went wrong
      </Typography>

      <Typography
        color="text.secondary"
        fontSize={{ xs: 13, sm: 14 }}
        maxWidth="400px"
      >
        {message}
      </Typography>

      <Button
        variant="contained"
        size="small"
        startIcon={<RefreshIcon />}
        onClick={onRetry}
        disabled={retrying}
        sx={{
          minWidth: 100,
          height: 34,

          px: 2,
          fontSize: "12px",
          borderRadius: "6px",
          textTransform: "none",
        }}
      >
        {retrying ? "Retrying..." : "Try Again"}
      </Button>
    </Stack>
  );
};

export default ApiError;
