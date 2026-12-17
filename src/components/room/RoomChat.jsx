
import { useState } from 'react';
import useChat from '../../hooks/useChat';
import { getToken } from '../../services/http';

function RoomChat({ roomCode }) {
  const token = getToken();

  const { messages, connected, sendMessage } = useChat(
    roomCode,
    token
  );

  const [content, setContent] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    if (!content.trim() || !connected) {
      return;
    }

    sendMessage(content);
    setContent('');
  }

  return (
    <section className="room-panel chat-panel">
      <div className="panel-heading">
        <h2>Room chat</h2>
        <span>
          {connected ? 'Connected' : 'Connecting...'}
        </span>
      </div>

      <div className="chat-messages">
        {messages.length === 0 ? (
          <div className="chat-empty">
            <p>No messages yet.</p>
            <span>Start the conversation!</span>
          </div>
        ) : (
          messages.map((message) => (
            <div className="chat-message" key={message.id}>
              <strong>{message.sender}</strong>
              <p>{message.content}</p>
              <small>
                {new Date(message.createdAt).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </small>
            </div>
          ))
        )}
      </div>

      <form className="chat-compose" onSubmit={handleSubmit}>
        <input
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="Write a message..."
          aria-label="Chat message"
          maxLength={500}
          disabled={!connected}
        />

        <button
          type="submit"
          disabled={!connected || !content.trim()}
        >
          Send
        </button>
      </form>
    </section>
  );
}

export default RoomChat;
