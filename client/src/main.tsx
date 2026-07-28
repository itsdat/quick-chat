import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";
import "goey-toast/styles.css";
import ToastProvider from "./components/feature/ToastProvider.tsx";
import { AuthProvider } from "./context/AuthContext.tsx";
import { ChatProvider } from "./context/ChatContext.tsx";
import "react-photo-view/dist/react-photo-view.css";
import { PhotoProvider } from "react-photo-view";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <PhotoProvider>
        <ToastProvider>
          <AuthProvider>
            <ChatProvider>
              <App />
            </ChatProvider>
          </AuthProvider>
        </ToastProvider>
      </PhotoProvider>
    </BrowserRouter>
  </StrictMode>,
);
