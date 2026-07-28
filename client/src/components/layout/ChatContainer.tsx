import assets from "@/assets/assets";
import { formatMessageTime } from "@/libs/utils";
import { useEffect, useRef, useState } from "react";
import BaseAvatar from "../common/avatar/BaseAvatar";
import { useChat } from "@/hooks/useChat";
import { useAuth } from "@/hooks/useAuth";
import { gooeyToast } from "goey-toast";
import type { IMessage } from "@/interfaces/message.interface";
import BaseImage from "../common/image/BaseImage";

function ChatContainerSkeleton() {
  return (
    <div className="h-full overflow-hidden relative backdrop-blur-lg animate-pulse">
      <div className="flex items-center gap-3 py-3 px-4 shadow dark:shadow-zinc-100/20">
        <div className="w-9 h-9 rounded-full bg-violet-500/20 dark:bg-gray-600" />
        <div className="h-4 w-32 rounded bg-violet-500/20 dark:bg-gray-600" />
      </div>

      <div className="flex flex-col h-[calc(100%-120px)] p-3 gap-7 pb-6">
        {[
          { align: "start", width: "w-40" },
          { align: "end", width: "w-56" },
          { align: "end", width: "w-32" },
          { align: "start", width: "w-48" },
          { align: "start", width: "w-24" },
          { align: "end", width: "w-40" },
        ].map((item, index) => (
          <div
            key={index}
            className={`flex items-end gap-2 ${
              item.align === "end" ? "flex-row-reverse" : ""
            }`}
          >
            <div className="w-9 h-9 rounded-full bg-violet-500/20 dark:bg-gray-600 shrink-0" />
            <div
              className={`h-12 rounded-xl  ${item.width} ${item.align === "start" ? "rounded-bl-none" : "rounded-br-none"} bg-violet-500/20 dark:bg-gray-600`}
            />
          </div>
        ))}
      </div>

      <div className="absolute shadow-[2px_2px_3px_2px_#99999980] bottom-0 left-0 right-0 flex items-center gap-3 p-3 backdrop-blur-3xl bg-white dark:bg-[#06010f]">
        <div className="flex-1 h-11 rounded-full bg-violet-500/10 dark:bg-gray-700" />
        <div className="w-11 aspect-square rounded-full bg-violet-500/10 dark:bg-gray-700" />
      </div>
    </div>
  );
}

export default function ChatContainer({
  setShowDetail,
  showDetail,
}: {
  setShowDetail: (value: boolean) => void;
  showDetail: boolean;
}) {
  const {
    selectedUser,
    setSelectedUser,
    messages,
    sendMessage,
    getMessages,
    isLoading,
  } = useChat();
  const { authUser, onlineUser } = useAuth();
  const [input, setInput] = useState<string>("");
  const [previewFile, setPreviewFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");

  const scrollEnd = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (scrollEnd.current && messages) {
      scrollEnd.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [selectedUser, messages]);

  const handleSendMessage = async (e?: React.SyntheticEvent) => {
    e?.preventDefault();

    if (previewFile) {
      await sendImageFile(previewFile);
      cancelPreview();
      return;
    }

    if (input.trim() === "") return;

    await sendMessage({ text: input.trim() });
    setInput("");
  };

  const handleSendImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file || !file.type.startsWith("image/")) {
      gooeyToast.error("Send fail", {
        description: "Please select an image file",
      });
      return;
    }

    setPreviewFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    e.target.value = "";
  };

  const cancelPreview = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewFile(null);
    setPreviewUrl("");
  };

  const sendImageFile = async (file: File) => {
    const reader = new FileReader();
    reader.onloadend = async () => {
      await sendMessage({ image: reader.result as string });
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  useEffect(() => {
    if (selectedUser) {
      getMessages(selectedUser?._id);
    }
  }, [selectedUser]);

  if (!selectedUser) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 text-gray-500 bg-white/10 max-md:hidden">
        <img src={assets.logo_icon} alt="" className="max-w-16 animate-pulse" />
        <p className="text-lg font-medium dark:text-white text-[#222]">
          Chat anytime, anywhere
        </p>
      </div>
    );
  }

  if (isLoading) {
    return <ChatContainerSkeleton />;
  }

  return (
    <div className="h-full overflow-scroll relative backdrop-blur-lg">
      <div className="flex items-center gap-3 py-3 px-4 shadow dark:shadow-zinc-100/20">
        <BaseAvatar
          url={selectedUser?.profilePic || assets.avatar_icon}
          status={onlineUser.includes(selectedUser._id) ? "online" : "offline"}
        />
        <p className="flex-1 text-lg dark:text-white transition-colors duration-200 flex items-center gap-2">
          {selectedUser?.fullName}
        </p>

        <img
          src={assets.arrow_icon}
          alt=""
          className="md:hidden max-w-7"
          onClick={() => setSelectedUser(null)}
        />

        <img
          onClick={() => setShowDetail(!showDetail)}
          src={assets.help_icon}
          alt=""
          className="max-md:hidden max-w-5 brightness-0 dark:brightness-100 transition-colors duration-200"
        />
      </div>

      <div className="flex flex-col h-[calc(100%-120px)] overflow-y-scroll p-3 gap-7 pb-6">
        {messages.map((mess: IMessage) => (
          <div
            key={mess?._id}
            className={`flex items-end gap-2 justify-end ${mess.senderId !== authUser?._id && "flex flex-row-reverse"}`}
          >
            {mess.image ? (
              <BaseImage
                url={mess.image}
                className="max-w-57.5 aspect-square shadow rounded-lg object-cover mb-4"
              />
            ) : (
              <p
                className={`p-2 max-w-sm md:text-sm font-light rounded-lg mb-4 wrap-break-word dark:bg-violet-500/30 bg-violet-800/70 text-white ${mess.senderId === authUser?._id ? "rounded-br-none" : "rounded-bl-none"}`}
              >
                {mess.text}
              </p>
            )}

            <div className="text-center text-xs">
              <img
                src={
                  mess.senderId === authUser?._id
                    ? authUser?.profilePic || assets?.avatar_icon
                    : selectedUser?.profilePic || assets?.avatar_icon
                }
                alt=""
                className="w-7 aspect-square rounded-full"
              />
              <p className="text-gray-500">
                {formatMessageTime(mess.createdAt)}
              </p>
            </div>
          </div>
        ))}

        <div ref={scrollEnd}></div>
      </div>

      <div className="absolute shadow-[2px_2px_3px_2px_#99999980] bottom-0 left-0 right-0 flex flex-col gap-2 p-3 backdrop-blur-3xl bg-white dark:bg-[#06010f]">
        {previewUrl && (
          <div className="relative w-fit">
            <BaseImage
              url={previewUrl}
              className="max-h-20 aspect-square object-cover rounded-lg "
            />
            <button
              onClick={cancelPreview}
              className="absolute -top-2 -right-2 bg-black/70 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
            >
              ✕
            </button>
          </div>
        )}

        <div className="flex items-center gap-3">
          <div className="flex-1 flex items-center dark:bg-[#282142] bg-white shadow-[#dedcdc] dark:shadow-none shadow-inner px-3 rounded-full">
            <input
              onChange={(e) => setInput(e.target.value)}
              value={input}
              onKeyDown={(e) =>
                e.key === "Enter" ? handleSendMessage(e) : null
              }
              type="text"
              placeholder="Send a message"
              className="flex-1 text-sm p-3 border-none rounded-lg outline-none dark:text-white text-black placeholder-gray-400"
            />
            <input
              onChange={handleSendImage}
              type="file"
              id="image"
              accept="image/*"
              hidden
            />
            <label htmlFor="image">
              <img
                src={assets.gallery_icon}
                className="w-5 mr-2 cursor-pointer brightness-0 dark:brightness-100"
                alt=""
              />
            </label>
          </div>
          <img
            src={assets.send_button}
            onClick={handleSendMessage}
            className="w-10 cursor-pointer"
            alt=""
          />
        </div>
      </div>
    </div>
  );
}
