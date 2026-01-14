"use client";

import { useAtom } from "jotai";
import { snackbarAtom, closeSnackbarAtom } from "@/lib/atoms/snackbar-atom";
import { Snackbar, Alert } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorIcon from "@mui/icons-material/Error";
import WarningIcon from "@mui/icons-material/Warning";
import InfoIcon from "@mui/icons-material/Info";

export default function SnackbarProvider() {
  const [snackbar, setSnackbar] = useAtom(snackbarAtom);
  const [, closeSnackbar] = useAtom(closeSnackbarAtom);

  const customIcons = {
    success: <CheckCircleIcon fontSize="inherit" sx={{ color: "green" }} />,
    error: <ErrorIcon fontSize="inherit" sx={{ color: "red" }} />,
    warning: <WarningIcon fontSize="inherit" sx={{ color: "orange" }} />,
    info: <InfoIcon fontSize="inherit" sx={{ color: "blue" }} />,
  };

  return (
    <Snackbar
      open={snackbar.open}
      autoHideDuration={3000}
      onClose={closeSnackbar}
      anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
    >
      <Alert
        onClose={closeSnackbar}
        severity={snackbar.severity}
        iconMapping={{
          success: customIcons.success,
          error: customIcons.error,
          warning: customIcons.warning,
          info: customIcons.info,
        }}
        sx={{ width: "100%", backgroundColor: "white", borderRadius: "16px" }}
      >
        {snackbar.message}
      </Alert>
    </Snackbar>
  );
}
