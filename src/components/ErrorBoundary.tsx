import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: "",
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || "发生了未知渲染错误",
    };
  }

  private handleReset = () => {
    this.setState({ hasError: false, errorMessage: "" });
  };

  render() {
    if (this.state.hasError) {
      return (
        <Box
          sx={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            p: 3,
            textAlign: "center",
            gap: 2,
          }}
        >
          <Typography variant="h6" fontWeight={700}>
            页面渲染出现异常
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ maxWidth: 460 }}
          >
            {this.state.errorMessage}
          </Typography>
          <Box sx={{ display: "flex", gap: 1.5 }}>
            <Button variant="contained" onClick={this.handleReset}>
              尝试恢复
            </Button>
            <Button
              variant="outlined"
              onClick={() => window.location.reload()}
            >
              刷新页面
            </Button>
          </Box>
        </Box>
      );
    }

    return this.props.children;
  }
}
