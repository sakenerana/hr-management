import React from "react";
import ReactDOM from "react-dom/client";
import { App as AntApp, ConfigProvider, theme as antdTheme } from "antd";
import App from "./App";
import { useHrStore } from "./store/hrStore";
import "./index.css";

function Root() {
  const darkMode = useHrStore((state) => state.darkMode);

  return (
    <ConfigProvider
      theme={{
        algorithm: darkMode ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
        token: {
          colorPrimary: darkMode ? "#60a5fa" : "#2563eb",
          colorBgBase: darkMode ? "#020617" : "#ffffff",
          colorBgContainer: darkMode ? "#0f172a" : "#ffffff",
          colorBorder: darkMode ? "#334155" : "#dbe4ef",
          colorText: darkMode ? "#e2e8f0" : "#0f172a",
          colorTextSecondary: darkMode ? "#94a3b8" : "#475569",
          colorFillSecondary: darkMode ? "#111827" : "#f8fafc",
          borderRadius: 8,
          fontFamily: "Segoe UI, sans-serif"
        },
        components: {
          Table: {
            headerBg: darkMode ? "#111827" : "#f8fafc",
            headerColor: darkMode ? "#cbd5e1" : "#334155",
            borderColor: darkMode ? "#1e293b" : "#e2e8f0",
            rowHoverBg: darkMode ? "#111827" : "#f8fafc",
          },
          Input: {
            activeBg: darkMode ? "#0f172a" : "#ffffff",
            hoverBorderColor: darkMode ? "#60a5fa" : "#2563eb",
            activeBorderColor: darkMode ? "#60a5fa" : "#2563eb",
          },
          Button: {
            defaultBg: darkMode ? "#0f172a" : "#ffffff",
            defaultBorderColor: darkMode ? "#334155" : "#cbd5e1",
            defaultColor: darkMode ? "#e2e8f0" : "#334155",
          },
          Modal: {
            contentBg: darkMode ? "#0f172a" : "#ffffff",
            headerBg: darkMode ? "#0f172a" : "#ffffff",
          },
          Segmented: {
            trackBg: darkMode ? "#111827" : "#f8fafc",
            itemSelectedBg: darkMode ? "#1e293b" : "#ffffff",
            itemSelectedColor: darkMode ? "#f8fafc" : "#0f172a",
          },
        }
      }}
    >
      <AntApp>
        <App />
      </AntApp>
    </ConfigProvider>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>,
);
