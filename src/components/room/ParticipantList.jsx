function ParticipantList({ maxPlayers = 4, participantName, room }) {
  const creatorName = room.createdBy?.username || room.createdByUsername || room.ownerName;
  const isCreator = creatorName && creatorName.toLowerCase() === participantName.toLowerCase();

  return (
    <aside className="room-panel participants-panel">
      <div className="panel-heading">
        <h2>People</h2>
        <span>1 / {maxPlayers}</span>
      </div>
      <div className="participant-row">
        <span className="participant-avatar">{participantName.charAt(0).toUpperCase()}</span>
        <div className="participant-details">
          <strong>{participantName}</strong>
          <small>{isCreator ? 'Host' : 'You'}</small>
        </div>
      </div>
      <p className="participant-placeholder">Other participants will appear here when the participant list is connected.</p>
    </aside>
  );
}

export default ParticipantList;
