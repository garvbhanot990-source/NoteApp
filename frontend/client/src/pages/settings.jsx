import { useNotes } from "../hooks/useNotes";

function Settings() {
  const { notes, settings, updateSettings, clearNotes } = useNotes();

  function handleclear() {
    if (window.confirm(`Delete all ${notes.length} notes? This cannot be undone.`)) {
      clearNotes();
    }
  }

  return (
    <main className="dashboard settings">
      <h1>Settings</h1>

      <section className="settings-row">
        <div>
          <label htmlFor="theme">Theme</label>
          <p>Choose light or dark mode.</p>
        </div>
        <select
          id="theme"
          value={settings.theme}
          onChange={(e) => updateSettings({ theme: e.target.value })}
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </section>

      <section className="settings-row">
        <div>
          <label htmlFor="sort-order">Sort notes</label>
          <p>Choose the order of notes on the dashboard.</p>
        </div>
        <select
          id="sort-order"
          value={settings.sort}
          onChange={(e) => updateSettings({ sort: e.target.value })}
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="title">Title A-Z</option>
        </select>
      </section>

      <section className="settings-row">
        <div>
          <label htmlFor="confirm-delete">Confirm before delete</label>
          <p>Ask me before a note is deleted.</p>
        </div>
        <input
          id="confirm-delete"
          type="checkbox"
          checked={settings.confirmDelete}
          onChange={(e) => updateSettings({ confirmDelete: e.target.checked })}
        />
      </section>

      <section className="settings-row">
        <div>
          <h2>Delete all notes</h2>
          <p>You have {notes.length} saved notes.</p>
        </div>
        <button
          type="button"
          className="note-btn note-btn-delete"
          onClick={handleclear}
          disabled={notes.length === 0}
        >
          Delete all
        </button>
      </section>
    </main>
  );
}

export default Settings;
