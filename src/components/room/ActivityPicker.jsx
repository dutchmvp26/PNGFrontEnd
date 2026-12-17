import { useState } from 'react';

function ActivityPicker({ activityType, onAdd }) {
  const [type, setType] = useState(activityType || 'VIDEO_GAMES');
  const [name, setName] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const value = name.trim();
    if (!value) return;
    onAdd((items) => [...items, { id: `${Date.now()}-${Math.random()}`, name: value, type }]);
    setName('');
  }

  return (
    <section className="room-panel activity-panel">
      <div className="panel-heading"><h2>Suggest an activity</h2></div>
      <p className="panel-help">Add something the group could do together.</p>
      <form className="activity-form" onSubmit={handleSubmit}>
        <label>
          <span>Type</span>
          <select value={type} onChange={(event) => setType(event.target.value)}>
            <option value="VIDEO_GAMES">Video game</option>
            <option value="BOARD_GAMES">Board game</option>
            <option value="SPORTS">Sport</option>
            <option value="OTHER">Other</option>
          </select>
        </label>
        <label className="activity-name-field">
          <span>Activity name</span>
          <input value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Mario Kart" maxLength={60} />
        </label>
        <button className="button button-primary" type="submit" disabled={!name.trim()}>Add activity</button>
      </form>
    </section>
  );
}

export default ActivityPicker;
