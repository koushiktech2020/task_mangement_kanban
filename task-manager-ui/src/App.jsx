import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AppRouter } from "@/routes/AppRouter";

/* ════ ▶ APP ROOT ════ */

const App = () => {
  return (
    <BrowserRouter>
      <AppRouter />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#ffffff",
            color: "#111827",
            border: "1px solid #e5e7eb",
            boxShadow: "0 4px 12px -2px rgba(17, 24, 39, 0.1)",
            fontSize: "13px",
          },
          success: { iconTheme: { primary: "#059669", secondary: "#ffffff" } },
          error: { iconTheme: { primary: "#dc2626", secondary: "#ffffff" } },
        }}
      />
    </BrowserRouter>
  );
};

export default App;
