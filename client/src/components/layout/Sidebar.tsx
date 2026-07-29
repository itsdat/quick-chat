import assets from "@/assets/assets";
import type { IUser } from "@/interfaces/user.interface";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ThemeToggleButton from "../feature/ThemeToggleButton";
import BaseAvatar from "../common/avatar/BaseAvatar";
import { useAuth } from "@/hooks/useAuth";
import { useChat } from "@/hooks/useChat";
import { LogOut } from "lucide-react";

export default function Sidebar() {
  const navigate = useNavigate();
  const [input, setInput] = useState<string>("");
  const { logout, onlineUser, authUser } = useAuth();
  const {
    getUsers,
    users,
    selectedUser,
    setSelectedUser,
    unseenMessages,
    setUnseenMessages,
  } = useChat();

  const filteredUsers = input
    ? users.filter((user: IUser) =>
        user.fullName.toLowerCase().includes(input.toLowerCase()),
      )
    : users;

  useEffect(() => {
    getUsers();
  }, [onlineUser]);

  return (
    <div
      className={`dark:bg-[#8185B2]/10 bg-[#8185B2]/5 h-full p-5 rounded-l-xl text-white flex flex-col ${selectedUser ? "max-md:hidden" : ""}`}
    >
      {/* Header: logo + menu */}
      <div className="flex justify-between items-center">
        <div className="relative inline-block max-w-40 select-none">
          <img src={assets.logo} alt="logo" className="w-full block" />
          <img
            src={assets.logo}
            alt=""
            className="w-full absolute top-0 left-0 brightness-0 dark:brightness-100"
            style={{ clipPath: "inset(0 0 0 20%)" }}
          />
        </div>
        <div className="relative group py-2">
          <img
            src={assets.menu_icon}
            alt="menu_logo"
            className="max-h-5 cursor-pointer brightness-0 dark:brightness-100"
          />
          <div className="absolute top-full right-0 z-20 w-40 p-1.5 rounded-md bg-white shadow-sm dark:bg-[#282142] dark:border dark:border-gray-600 text-gray-800 dark:text-gray-100 hidden group-hover:block">
            <p
              onClick={() => navigate("/profile")}
              className="cursor-pointer text-sm flex items-center justify-start gap-2 hover:bg-zinc-100 dark:hover:bg-purple-50/10 p-1.5 transition-colors duration-200 rounded"
            >
              <img
                src={authUser?.profilePic ?? assets.avatar_icon}
                alt="menu_logo"
                className="w-7 aspect-square rounded-full cursor-pointer"
              />
              <span>Edit Profile</span>
            </p>
            <hr className="my-1 border-t dark:border-purple-300/20 border-gray-200" />
            <p
              onClick={() => logout()}
              className="cursor-pointer text-sm flex items-center justify-start gap-2 hover:bg-red-50 dark:hover:bg-purple-50/10 p-1.5 transition-colors duration-200 rounded text-red-500 dark:text-red-400"
            >
              <LogOut className="size-6 w-7" />
              <span>Logout</span>
            </p>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="dark:bg-[#282142] bg-white shadow-[#dedcdc] dark:shadow-none shadow-inner rounded-full flex items-center gap-2 py-3 px-4 mt-5">
        <img src={assets.search_icon} alt="search" className="w-3" />
        <input
          onChange={(e) => setInput(e.target.value)}
          type="text"
          className="bg-transparent border-none outline-none dark:text-white text-black text-xs placeholder-[#c8c8c8] flex-1"
          placeholder="Search friend..."
        />
      </div>

      {/* User list — chiếm hết khoảng trống còn lại, tự scroll riêng */}
      <div className="flex flex-col mt-5 flex-1 overflow-y-auto">
        {filteredUsers.map((item: IUser) => (
          <div
            onClick={() => {
              setSelectedUser(item);
              setUnseenMessages((prev: any) => ({
                ...prev,
                [item?._id]: 0,
              }));
            }}
            key={item._id}
            className={`relative flex items-center gap-2 p-2 pl-4 rounded cursor-pointer max-sm:text-sm ${
              selectedUser?._id === item?._id && "bg-violet-400/30"
            }`}
          >
            <BaseAvatar
              url={item?.profilePic}
              status={onlineUser.includes(item._id) ? "online" : "offline"}
            />
            <div className="flex flex-col leading-5">
              <p className="text-black dark:text-white">{item?.fullName}</p>
              {onlineUser.includes(item._id) ? (
                <span className="dark:text-green-400 text-green-600 text-xs">
                  Online
                </span>
              ) : (
                <span className="text-xs dark:text-neutral-400 text-gray-500">
                  Offline
                </span>
              )}
              {unseenMessages[item._id] > 0 && (
                <p className="absolute top-4 right-4 text-xs h-5 w-5 flex justify-center items-center rounded-full bg-violet-500/50">
                  {unseenMessages[item._id]}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Footer: luôn dính đáy nhờ mt-auto */}
      <div className="mt-auto pt-4 flex justify-center">
        <ThemeToggleButton />
      </div>
    </div>
  );
}
