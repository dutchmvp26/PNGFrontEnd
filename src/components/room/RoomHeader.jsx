import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function RoomHeader({ room }) {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(room.roomCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="room-header">
      <div>
        <p className="room-eyebrow">ROOM</p>
        <h1>{room.name}</h1>
        {room.description && <p className="room-description">{room.description}</p>}
      </div>
      <div className="room-header-actions">
        <div className="room-code"><span>Room code</span><strong>{room.roomCode}</strong></div>
        <button type="button" className="button button-secondary" onClick={copyCode}>{copied ? 'Copied' : 'Copy code'}</button>
        <button type="button" className="button button-quiet" onClick={() => navigate('/')}>Leave room</button>
      </div>
    </section>
  );
}

export default RoomHeader;
