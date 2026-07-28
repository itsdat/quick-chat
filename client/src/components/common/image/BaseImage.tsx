import { useEffect, useState } from "react";
import { PhotoView } from "react-photo-view";
import fallbackImg from "@/assets/no-image.jpg";
import { cn } from "@/libs/utils";

export default function BaseImage({
  url,
  className,
}: {
  url: string;
  className: string;
}) {
  const [src, setSrc] = useState(url || fallbackImg);

  useEffect(() => {
    setSrc(url || fallbackImg);
  }, [url]);
  return (
    <>
      <PhotoView src={src}>
        <img
          className={cn("", className)}
          onError={() => setSrc(fallbackImg)}
          src={src}
          alt=""
        />
      </PhotoView>
    </>
  );
}
