import BaseAvatar from "../common/avatar/BaseAvatar";
import { useChat } from "@/hooks/useChat";
import { useAuth } from "@/hooks/useAuth";
import { useEffect, useState } from "react";
import type { IMessage } from "@/interfaces/message.interface";
import BaseImage from "../common/image/BaseImage";
import { Image } from "lucide-react";

function RightSidebarSkeleton() {
  return (
    <div className="dark:bg-[#8185B2]/10 bg-[#8185B2]/5 text-white w-full relative overflow-y-scroll animate-pulse">
      <div className="pt-16 flex flex-col items-center gap-2 text-xs font-light mx-auto">
        <div className="rounded-full bg-violet-500/20 dark:bg-gray-600 w-20 h-20" />
        <div className="h-5 w-32 rounded bg-violet-500/20 dark:bg-gray-600 mt-1" />
        <div className="h-3 w-48 rounded bg-violet-500/20 dark:bg-gray-600 mt-1" />
      </div>

      <hr className="dark:border-zinc-100/20 border-zinc-400/30 my-4" />

      <div className="px-5 text-xs">
        <div className="flex items-center justify-between w-full">
          <div className="h-5 w-16 rounded bg-violet-500/20 dark:bg-gray-600" />
          <div className="h-5 w-6 rounded bg-violet-500/20 dark:bg-gray-600" />
        </div>
        <div className="mt-2 grid grid-cols-4 gap-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="w-full aspect-square rounded-md bg-violet-500/20 dark:bg-gray-600"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function RightSidebar({
  showDetail = true,
}: {
  showDetail: boolean;
}) {
  const { selectedUser, messages, isLoading } = useChat();
  const { onlineUser } = useAuth();
  const [messImages, setMessImages] = useState<string[]>([]);

  useEffect(() => {
    const images = messages
      .filter((mess: IMessage) => mess.image)
      .map((mess: IMessage) => mess.image as string);

    setMessImages(images);
  }, [messages]);

    if (!selectedUser || !showDetail) return null;

  if (isLoading) {
    return <RightSidebarSkeleton />;
  }

  console.log("showDetail");
  

  return (
    <div
      className={`dark:bg-[#8185B2]/10 bg-[#8185B2]/5 text-white relative overflow-y-scroll ${selectedUser ? "max-md:hidden" : ""}`}
    >
      <div className="pt-16 flex flex-col items-center gap-2 text-xs font-light mx-auto">
        <BaseAvatar
          url={selectedUser?.profilePic}
          size={80}
          status={onlineUser.includes(selectedUser._id) ? "online" : "offline"}
        />
        <h1 className="px-10 text-xl font-medium mx-auto flex items-center gap-2 text-black dark:text-white">
          {selectedUser?.fullName}
        </h1>
        <p className="px-10 mx-auto text-gray-800 dark:text-[#f1f1f1]">
          {selectedUser?.bio}
        </p>
      </div>

      <hr className="dark:border-zinc-100/20 border-zinc-400/30 my-4" />

      <div className="px-5 text-xs">
        <div className="flex items-center justify-between w-full">
          <p className="text-violet-700 text-sm flex items-center justify-start gap-1">
            <Image className="size-5" />
            Media
          </p>
          <p className="text-violet-700 text-sm flex items-center justify-start gap-1">
            {messImages.length}
          </p>
        </div>
        <div className="mt-2 max-h-50 overflow-y-scroll grid grid-cols-4 gap-2">
          {messImages.map((url, index) => (
            <div key={index} className="cursor-pointer rounded">
              <BaseImage
                url={url}
                className="w-full aspect-square object-cover rounded-md"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
