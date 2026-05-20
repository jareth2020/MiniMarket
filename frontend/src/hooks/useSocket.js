import { useEffect, useState } from "react";

export default function useSocket(url) {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (!url) return undefined;

    const socket = new WebSocket(url);
    socket.onmessage = (event) => {
      try {
        const payload = JSON.parse(event.data);
        setMessages((prev) => [payload, ...prev].slice(0, 6));
      } catch (error) {
        // Ignore malformed payloads
      }
    };

    return () => socket.close();
  }, [url]);

  return messages;
}
