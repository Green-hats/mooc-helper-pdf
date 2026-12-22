import * as React from "react";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import { useAppStore } from "@/store/useAppStore";

export const Message: React.FC = () => {
  const message = useAppStore((s) => s.message);
  const closeMessage = useAppStore((s) => s.closeMessage);

  const handleClose = React.useCallback(
    (_?: React.SyntheticEvent | Event, reason?: string) => {
      if (reason === "clickaway") {
        return;
      }
      closeMessage();
    },
    [closeMessage]
  );

  return (
    <Snackbar
      open={message.show}
      autoHideDuration={3500}
      onClose={handleClose}
      anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
    >
      <Alert
        onClose={handleClose}
        severity={message.severity}
        variant="filled"
        sx={{ width: "100%" }}
      >
        {message.msg}
      </Alert>
    </Snackbar>
  );
};
