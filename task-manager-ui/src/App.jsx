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
            background: "#fbfaf6",
            color: "#1f2430",
            border: "1px solid #e2ded0",
            boxShadow: "0 4px 12px -2px rgba(28, 43, 61, 0.15)",
            fontSize: "13px",
            fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
          },
          success: { iconTheme: { primary: "#0f8a7e", secondary: "#fbfaf6" } },
          error: { iconTheme: { primary: "#c1442b", secondary: "#fbfaf6" } },
        }}
      />
    </BrowserRouter>
  );
};

export default App;
