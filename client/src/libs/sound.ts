// src/libs/sound.ts
let notificationAudio: HTMLAudioElement | null = null;

const getNotificationAudio = (): HTMLAudioElement => {
  if (!notificationAudio) {
    notificationAudio = new Audio("/sounds/notification.mp3");
    notificationAudio.volume = 0.5;
  }
  return notificationAudio;
};

// export const playNotificationSound = () => {
//   try {
//     const audio = getNotificationAudio();
//     audio.currentTime = 0; // reset về đầu, cho phép phát liên tục nhiều lần
//     audio.play().catch((error) => {
//       // Trình duyệt chặn autoplay nếu user chưa từng tương tác với trang
//       console.warn("Không thể phát âm thanh thông báo:", error);
//     });
//   } catch (error) {
//     console.error("playNotificationSound error:", error);
//   }
// };

export const playNotificationSound = () => {
  const soundEnabled = localStorage.getItem("soundEnabled") !== "false";
  if (!soundEnabled) return;

  try {
    const audio = getNotificationAudio();
    audio.currentTime = 0;
    audio.play().catch((error) => {
      console.warn("Không thể phát âm thanh thông báo:", error);
    });
  } catch (error) {
    console.error("playNotificationSound error:", error);
  }
};