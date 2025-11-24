import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";

export default function Room() {
  const params = useParams();
  const roomId = params.roomId;

  const WS_URL = "ws://localhost:3000/ws?room_id=" + roomId;

  const [chat, updateChat] = useState([]);
  const socket = useRef(null);
  useEffect(() => {
    const ws = new WebSocket(WS_URL);
    socket.current = ws;

    ws.onopen = () => {
      console.log("WebSocket connected");
    };

    ws.onmessage = (event) => {
      console.log("Message from server: ", event.data);
      updateChat((c) => [...c, event.data]);
    };

    ws.onerror = (error) => {
      console.error("WebSocket error: ", error);
    };

    ws.onclose = () => {
      console.log("WebSocket disconnected");
      socket.current = null;
    };

    return () => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.close();
      }
      socket.current = null;
    };
  }, []);

  const [newMessage, setNewMessage] = useState("");

  const handleSend = () => {
    if (newMessage.trim() !== "") {
      socket.current.send(newMessage);
      setNewMessage("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <header className="p-4 bg-white shadow-md">
        <h1 className="text-center">Room {roomId}</h1>
      </header>

      <main className="flex-1 p-4 overflow-y-auto">
        {chat.map((msg, index) => (
          <div
            key={index}
            className="bg-green-500 text-white p-3 rounded-lg shadow-md mb-3 max-w-md"
          >
            {msg}
          </div>
        ))}
      </main>

      <footer className="p-4 bg-white shadow-md">
        <div className="flex">
          <input
            type="text"
            placeholder="Scrie un mesaj..."
            className="flex-1 p-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button
            className="p-2 bg-blue-500 text-white rounded-r-lg hover:bg-blue-600"
            onClick={handleSend}
          >
            Send
          </button>
        </div>
      </footer>
    </div>
  );
}
