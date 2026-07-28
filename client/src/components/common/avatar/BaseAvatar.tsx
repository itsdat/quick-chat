import assets from "@/assets/assets";
import { useState, useEffect } from "react";

export default function BaseAvatar({
  url,
  size = 35,
  status = "default",
}: {
  url?: string;
  size?: number;
  status?: "online" | "offline" | "away" | "typing" | "default";
}) {
  const fallbackImg = assets.avatar_icon;
  const [src, setSrc] = useState(url || fallbackImg);

  useEffect(() => {
    setSrc(url || fallbackImg);
  }, [url]);

  return (
    <div className="relative">
      <img
        src={src}
        onError={() => setSrc(fallbackImg)}
        alt="avatar"
        className="rounded-full aspect-square"
        style={{ width: size, height: size }}
      />
      {status === "typing" ? (
        <div
          style={{ width: size * 0.65, height: size * 0.4 }}
          className="bg-white absolute -bottom-1 right-0 rounded-full border-2 border-white shadow-sm flex items-center justify-center gap-[2px] px-1"
        >
          <span
            className="bg-black w-1 aspect-square rounded-full animate-bounce"
            style={{
              width: size * 0.08,
              height: size * 0.08,
              animationDelay: "0ms",
            }}
          />
          <span
            className="bg-black w-1 aspect-square rounded-full animate-bounce"
            style={{
              width: size * 0.08,
              height: size * 0.08,
              animationDelay: "150ms",
            }}
          />
          <span
            className="bg-black w-1 aspect-square rounded-full animate-bounce"
            style={{
              width: size * 0.08,
              height: size * 0.08,
              animationDelay: "300ms",
            }}
          />
        </div>
      ) : status === "default" ? (
        <></>
      ) : (
        <div
          className={`aspect-square rounded-full absolute -bottom-0.5 right-px border-2 border-white ${status === "online" ? "bg-green-500" : status === "offline" ? "bg-gray-500" : status === "away" ? "bg-yellow-500" : ""}`}
          style={{ width: size / 3.5 }}
        ></div>
      )}
    </div>
  );
}
