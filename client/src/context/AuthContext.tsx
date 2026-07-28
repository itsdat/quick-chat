import { API_ROUTE } from "@/constants/routes/route-config.constant";
import type { IUser } from "@/interfaces/user.interface";
import type { AxiosInstance } from "axios";
import axios from "axios";
import { gooeyToast } from "goey-toast";
import { createContext, useEffect, useState, type ReactNode } from "react";
import { io, type Socket } from "socket.io-client";

interface AuthCredentials {
  email: string;
  password: string;
  fullName?: string;
  bio?: string;
}

interface AuthContextType {
  axios: AxiosInstance;
  authUser: IUser | null;
  socket: Socket | null;
  onlineUser: string[];
  isCheckingAuth: boolean;
  login: (
    state: "signin" | "signup",
    credentials: AuthCredentials,
  ) => Promise<void>;
  logout: () => void;
  updateProfile: (body: Partial<IUser>) => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);

const backendURL = `${import.meta.env.VITE_BACKEND_URL}/api/v1`;
axios.defaults.baseURL = backendURL;

const getErrorMessage = (error: unknown) => {
  return axios.isAxiosError(error) && error.response?.data?.message
    ? error.response.data.message
    : "Something went wrong";
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token"),
  );
  const [authUser, setAuthUser] = useState<IUser | null>(null);
  const [onlineUser, setOnlineUser] = useState<string[]>([]);
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  const checkAuth = async () => {
    try {
      const { data } = await axios.get(API_ROUTE.AUTH.CHECK_AUTH);
      if (data.success) {
        setAuthUser(data.data); // ✅ sửa từ data.user -> data.data
        connectSocket(data.data);
      }
    } catch (error) {
      gooeyToast.error("Error", { description: getErrorMessage(error) });
    } finally {
      setIsCheckingAuth(false);
    }
  };

  const connectSocket = (userData: IUser) => {
    if (!userData || socket?.connected) return;

    const newSocket = io(`${import.meta.env.VITE_BACKEND_URL}`, {
      query: { userId: userData._id },
    });

    setSocket(newSocket);

    newSocket.on("getOnlineUsers", (userIds: string[]) => {
      setOnlineUser(userIds);
    });
  };

  const login = async (
    state: "signin" | "signup",
    credentials: AuthCredentials,
  ) => {
    try {
      const endpoint =
        state === "signup" ? API_ROUTE.AUTH.SIGNUP : API_ROUTE.AUTH.SIGNIN;

      const { data } = await axios.post(endpoint, credentials);

      if (data.success) {
        setAuthUser(data.data);
        connectSocket(data.data);
        axios.defaults.headers.common["token"] = data.token;
        setToken(data.token);
        localStorage.setItem("token", data.token);
        gooeyToast.success(data.message, {
          description: "Welcome to Quick Chat - Chat anytime, anywhere",
        });
      } else {
        gooeyToast.error("Signin Fail", { description: data.message });
      }
    } catch (error) {
      gooeyToast.error("Signin Fail", { description: getErrorMessage(error) });
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setAuthUser(null);
    setOnlineUser([]);
    delete axios.defaults.headers.common["token"];
    socket?.disconnect();
    setSocket(null);
    gooeyToast.success("Logged out", {
      description: "See you again soon!",
    });
  };

  const updateProfile = async (body: Partial<IUser>) => {
    try {
      const { data } = await axios.put(API_ROUTE.AUTH.UPDATE_PROFILE, body);
      if (data.success) {
        setAuthUser(data.data);
        gooeyToast.success(data.message, {
          description: "Profile updated successfully",
        });
      }
    } catch (error) {
      gooeyToast.error("Update Fail", { description: getErrorMessage(error) });
    }
  };

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common["token"] = token;
      checkAuth();
    } else {
      setIsCheckingAuth(false);
    }
  }, []);

  const value: AuthContextType = {
    axios,
    authUser,
    socket,
    onlineUser,
    isCheckingAuth,
    login,
    logout,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};