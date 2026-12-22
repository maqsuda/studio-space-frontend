"use client";

import { Toaster } from "react-hot-toast";

export function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      gutter={10}
      toastOptions={{
        duration: 4000,
        style: {
          background: "#ffffff",
          color: "#2c1a43",
          border: "1px solid rgba(166, 107, 210, 0.3)",
          borderRadius: "12px",
          padding: "12px 16px",
          fontSize: "14px",
          boxShadow: "0 18px 40px -18px rgba(113, 78, 170, 0.45)",
        },
        success: {
          iconTheme: { primary: "#A66BD2", secondary: "#ffffff" },
        },
        error: {
          iconTheme: { primary: "#dc2626", secondary: "#ffffff" },
        },
      }}
    />
  );
}

export default ToastProvider;
