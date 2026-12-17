function VotingSelection({ activities, onRemove }) {
  return (
    <section className="room-panel voting-panel">
      <div className="panel-heading"><h2>Voting</h2><span>{activities.length} {activities.length === 1 ? 'option' : 'options'}</span></div>
      <p className="panel-help">These are the activities suggested so far.</p>
      <ul className="activity-list">
        {activities.map((activity) => (
          <li key={activity.id}>
            <div><strong>{activity.name}</strong><small>{activity.type.replaceAll('_', ' ').toLowerCase()}</small></div>
            <button type="button" className="remove-activity" onClick={() => onRemove(activity.id)}>Remove</button>
          </li>
        ))}
      </ul>
      <p className="voting-notice">Voting will be enabled once voting is connected to the backend.</p>
    </section>
  );
}

export default VotingSelection;
