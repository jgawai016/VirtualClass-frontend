import { useEffect, useState } from "react";
import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";
import { useParams } from "react-router-dom";
import '../../style/ChatRoom.css';

const ChatRoom = () => {

  const { classId } = useParams();
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [stompClient, setStompClient] = useState(null);

  const userName = localStorage.getItem("username");

  useEffect(() => {

    const socket = new SockJS("http://localhost:8080/ws");

    const client = new Client({
      webSocketFactory: () => socket,

      onConnect: () => {

        client.subscribe(`/topic/class/${classId}`, (msg) => {

          const chatMessage = JSON.parse(msg.body);

          setMessages(prev => [...prev, chatMessage]);

        });
      }
    });

    client.activate();
    setStompClient(client);

  }, [classId]);

  const sendMessage = () => {

  if (message && stompClient) {

    const chatMessage = {
      classId: Number(classId),
      senderId: Number(localStorage.getItem("userId")),
      senderName: userName,
      senderRole: localStorage.getItem("userType"),
      content: message
    };

    stompClient.publish({
      destination: "/app/chat.sendMessage",
      body: JSON.stringify(chatMessage)
    });

    setMessage("");
  }
};

  return (

    <div className="chat-container">

      <h2>Class Chat</h2>

      <div className="chat-box">

        {messages.map((msg, index) => (
          <div key={index} className="chat-message">
            <strong>{msg.senderName}</strong> {msg.content}
          </div>
        ))}

      </div>

      <div className="chat-input">

        <input
          type="text"
          placeholder="Type message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button onClick={sendMessage}>
          Send
        </button>

      </div>

    </div>

  );
};

export default ChatRoom;