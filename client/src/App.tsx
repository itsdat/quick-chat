import { Navigate, Route, Routes } from "react-router-dom";
import HomePage from "./pages/home/HomePage";
import LoginPage from "./pages/auth/login/LoginPage";
import ProfilePage from "./pages/profile/ProfilePage";
import ThemeSync from "./components/feature/ThemeSync";
import { useThemeStore } from "./stores/useThemeStore";
import { useAuth } from "./hooks/useAuth";

export default function App() {
  const themeName = useThemeStore((state) => state.themeName);
  const { authUser, isCheckingAuth } = useAuth();

  if (isCheckingAuth) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }
  return (
    <div
      className={`${themeName === "dark" ? "bg-[url('./src/assets/bgImage.svg')]" : "bg-[url('./src/assets/bgImageLight.svg')]"} bg-size-[60%] bg-white dark:bg-[#06010f] transition-colors duration-300 bg-no-repeat bg-center h-screen`}
    >
      <ThemeSync />
      <Routes>
        <Route
          path="/"
          element={authUser ? <HomePage /> : <Navigate to="/login" />}
        />
        <Route
          path="/login"
          element={!authUser ? <LoginPage /> : <Navigate to="/" />}
        />
        <Route
          path="/profile"
          element={authUser ? <ProfilePage /> : <Navigate to="/login" />}
        />
      </Routes>
    </div>
  );
}
