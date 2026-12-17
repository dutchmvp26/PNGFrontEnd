import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { getRoom } from '../services/roomService';
import RoomHeader from '../components/room/RoomHeader';
import ParticipantList from '../components/room/ParticipantList';
import ActivityPicker from '../components/room/ActivityPicker';
import VotingSelection from '../components/room/VotingSelection';
import RoomChat from '../components/room/RoomChat';
import './Room.css';

function Room() {
  const { roomCode } = useParams();
  const { user } = useAuth();
  const location = useLocation();
  const [room, setRoom] = useState(null);
  const [error, setError] = useState('');
  const [activities, setActivities] = useState([]);

  
  const participantName = location.state?.participant?.name
    || location.state?.participant?.displayName
    || user?.username
    || 'You';

  useEffect(() => {
    let ignore = false;
    getRoom(roomCode)
      .then((data) => { if (!ignore) setRoom(data); })
      .catch((err) => { if (!ignore) setError(err.message); });
    return () => { ignore = true; };
  }, [roomCode]);

  if (error) return <div className="room-page room-state"><p className="error-message">{error}</p><Link to="/" className="back-button">Back to home</Link></div>;
  if (!room) return <p className="room-loading">Loading room...</p>;

  return (
    <div className="room-page">
      <RoomHeader room={room} />
      <div className="room-layout">
        <ParticipantList maxPlayers={room.numberOfPlayers} participantName={participantName} room={room} />
        <main className="room-main">
          <ActivityPicker activityType={room.activityType} onAdd={setActivities} />
          {activities.length > 0 && (
            <VotingSelection activities={activities} onRemove={(id) => setActivities((items) => items.filter((item) => item.id !== id))} />
          )}
        </main>
        <RoomChat roomCode={roomCode} />
      </div>
      <p className="room-prototype-note">Room activities, voting, participants and chat are UI previews for now; they are not saved or shared with other participants yet.</p>
    </div>
  );
}

export default Room;
