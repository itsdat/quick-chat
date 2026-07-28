import { API_ROUTE } from "@/constants/routes/route-config.constant";
import { useAuth } from "@/hooks/useAuth";
import type { IMessage } from "@/interfaces/message.interface";
import type { IUser } from "@/interfaces/user.interface";
import { setFaviconBadge } from "@/libs/favicon";
import { playNotificationSound } from "@/libs/sound";
import { gooeyToast } from "goey-toast";
import { createContext, useEffect, useState, type ReactNode } from "react";

interface ChatContextType {
  messages: IMessage[];
  users: IUser[];
  selectedUser: IUser | null;
  isLoading: boolean;
  getUsers: () => Promise<void>;
  getMessages: (userId: string) => Promise<void>;
  sendMessage: (messageData: Partial<IMessage>) => Promise<void>;
  setSelectedUser: React.Dispatch<React.SetStateAction<IUser | null>>;
  unseenMessages: Record<string, number>;
  setUnseenMessages: React.Dispatch<
    React.SetStateAction<Record<string, number>>
  >;
}

export const ChatContext = createContext<ChatContextType | undefined>(
  undefined,
);

export const ChatProvider = ({ children }: { children: ReactNode }) => {
  const [messages, setMessages] = useState<IMessage[]>([]);
  const [users, setUsers] = useState<IUser[]>([]);
  const [selectedUser, setSelectedUser] = useState<IUser | null>(null);
  const [unseenMessages, setUnseenMessages] = useState<Record<string, number>>(
    {},
  );
  const [isLoadingUsers, setIsLoadingUsers] = useState<boolean>(false);
  const [isLoadingMessages, setIsLoadingMessages] = useState<boolean>(false);

  const { axios, socket } = useAuth();

  const getUsers = async () => {
    setIsLoadingUsers(true);
    try {
      const { data } = await axios.get(API_ROUTE.MESSAGE.GET_USERS);
      if (data.success) {
        setUsers(data.data);
        setUnseenMessages(data.unseenMessages);
      }
    } catch (error: any) {
      gooeyToast.error("Error", { description: error.message });
    } finally {
      setIsLoadingUsers(false);
    }
  };

  const getMessages = async (userId: string) => {
    setIsLoadingMessages(true);
    try {
      const { data } = await axios.get(
        `${API_ROUTE.MESSAGE.GET_MESSAGES}/${userId}`,
      );
      if (data.success) {
        setMessages(data.data);
      }
    } catch (error: any) {
      gooeyToast.error("Error", { description: error.message });
    } finally {
      setIsLoadingMessages(false);
    }
  };

  const sendMessage = async (messageData: Partial<IMessage>) => {
    try {
      const { data } = await axios.post(
        `${API_ROUTE.MESSAGE.SEND_MESSAGES}/${selectedUser?._id}`,
        messageData,
      );
      if (data.success) {
        setMessages((prevMessages) => [...prevMessages, data.data]);
      } else {
        gooeyToast.error("Error", { description: data.message });
      }
    } catch (error: any) {
      gooeyToast.error("Error", { description: error.message });
    }
  };

  const subscribeToMessages = () => {
    if (!socket) return;
    socket.on("newMessage", (newMessage: IMessage) => {
      const senderId = newMessage.senderId.toString();

      if (selectedUser && senderId === selectedUser._id.toString()) {
        newMessage.seen = true;
        setMessages((prevMessages) => [...prevMessages, newMessage]);
        axios.put(`${API_ROUTE.MESSAGE.MARK_MESSAGES}/${newMessage._id}`);
      } else {
        playNotificationSound();
        setUnseenMessages((prevUnseenMessages) => ({
          ...prevUnseenMessages,
          [senderId]: prevUnseenMessages[senderId]
            ? prevUnseenMessages[senderId] + 1
            : 1,
        }));
      }
    });
  };

  const unSubscribeFromMessages = () => {
    if (socket) socket.off("newMessage");
  };

  useEffect(() => {
    subscribeToMessages();
    return () => unSubscribeFromMessages();
  }, [selectedUser, socket]);

  useEffect(() => {
    const totalUnseen = Object.values(unseenMessages).reduce(
      (sum, count) => sum + count,
      0,
    );
    setFaviconBadge(totalUnseen);
  }, [unseenMessages]);

  const isLoading = isLoadingUsers || isLoadingMessages;

  const value: ChatContextType = {
    messages,
    users,
    selectedUser,
    isLoading,
    getUsers,
    getMessages,
    sendMessage,
    setSelectedUser,
    unseenMessages,
    setUnseenMessages,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};
