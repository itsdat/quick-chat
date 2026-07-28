import { useState } from "react";
import ChatContainer from "../../components/layout/ChatContainer";
import RightSidebar from "../../components/layout/RightSidebar";
import Sidebar from "../../components/layout/Sidebar";
import { useChat } from "@/hooks/useChat";

export default function HomePage() {
  const { selectedUser } = useChat();
  const [showDetail, setShowDetail] = useState<boolean>(false);

  const gridCols = !selectedUser
    ? "md:grid-cols-[1fr_3fr]"
    : showDetail
      ? "md:grid-cols-[1fr_1.5fr_1fr] xl:grid-cols-[1fr_2fr_1fr]"
      : "md:grid-cols-[1fr_3fr]";

  return (
    <div className="w-full sm:px-[15%] sm:py-[5%] h-screen">
      <div
        className={`backdrop-blur-xl transition-colors duration-200 border-2 dark:border-gray-600 shadow-xl border-zinc-100 rounded-2xl overflow-hidden h-full grid grid-cols-1 relative ${gridCols}`}
      >
        <Sidebar />
        <ChatContainer setShowDetail={setShowDetail} showDetail={showDetail} />
        <RightSidebar showDetail={showDetail} />
      </div>
    </div>
  );
}
