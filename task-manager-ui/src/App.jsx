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
            color: "#12161c",
            border: "1px solid #e2e6eb",
            boxShadow: "0 8px 24px -4px rgba(18, 22, 28, 0.12)",
            fontSize: "13px",
          },
          success: { iconTheme: { primary: "#16a34a", secondary: "#ffffff" } },
          error: { iconTheme: { primary: "#dc2626", secondary: "#ffffff" } },
        }}
      />
    </BrowserRouter>
  );
};

export default App;
