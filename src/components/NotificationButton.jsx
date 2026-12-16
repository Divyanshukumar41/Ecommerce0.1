import { messaging, getToken } from "../firebase/firebase";
import axios from "axios";

function NotificationButton() {

  const enableNotifications = async () => {
    try {
      const permission = await Notification.requestPermission();

      if (permission !== "granted") {
        alert("Notification permission denied");
        return;
      }

      const registration = await navigator.serviceWorker.register(
        "/firebase-messaging-sw.js"
      );

      const token = await getToken(messaging, {
        vapidKey: import.meta.env.VITE_FIREBASE_VAPID_KEY,
        serviceWorkerRegistration: registration
      });

      if (token) {
        await axios.post(
          "http://localhost:5000/api/notifications/register",
          { token }
        );

        alert("Notifications enabled!");
      }

    } catch (error) {
      console.error("Notification error:", error);
    }
  };

  return (
    <button onClick={enableNotifications}>
      Enable Notifications
    </button>
  );
}

export default NotificationButton;