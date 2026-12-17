
import { useEffect, useRef, useState } from "react";
import { Client } from "@stomp/stompjs";

const WS_URL = `${window.location.protocol === "https:" ? "wss" : "ws"}://${window.location.host}/ws`;

export default function useChat(roomCode, token) {
    const [messages, setMessages] = useState([]);
    const [connected, setConnected] = useState(false);

    const clientRef = useRef(null);

    useEffect(() => {
        if (!roomCode || !token) {
            return;
        }

        const client = new Client({
            brokerURL: WS_URL,

            connectHeaders: {
                Authorization: `Bearer ${token}`
            },

            reconnectDelay: 5000,

onConnect: async () => {
    setConnected(true);

    try {
        const response = await fetch(
            `/api/chat/history?roomCode=${encodeURIComponent(roomCode)}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        if (!response.ok) {
            throw new Error("Failed to load chat history.");
        }

        const history = await response.json();
        setMessages(history);

    } catch (error) {
        console.error("Chat history error:", error);
    }

    client.subscribe(
        `/topic/rooms/${roomCode.toUpperCase()}`,
        (message) => {
            const chatMessage = JSON.parse(message.body);

            setMessages((previousMessages) => [
                ...previousMessages,
                chatMessage
            ]);
        }
    );
},


            onDisconnect: () => {
                setConnected(false);
            },

            onStompError: (frame) => {
                console.error("STOMP error:", frame.headers["message"]);
            }
        });

        clientRef.current = client;
        client.activate();

        return () => {
            setConnected(false);
            client.deactivate();
            clientRef.current = null;
        };
    }, [roomCode, token]);

   function sendMessage(content) {
    const trimmedContent = content.trim();

    if (!trimmedContent) {
        return;
    }

    if (!clientRef.current || !connected) {
        console.error("Chat is not connected.");
        return;
    }

    clientRef.current.publish({
        destination: "/app/chat.send",
        body: JSON.stringify({
            roomCode: roomCode.toUpperCase(),
            content: trimmedContent
        })
    });
}

    return {
        messages,
        connected,
        sendMessage
    };
}
