import { useState } from "react";
import { useNotes } from "../hooks/useNotes";
import { Notesform } from "../features/notes/Noteform";
import Notelist from "../features/notes/Notelist";

function Dashboard() {
  const { notes, error, settings } = useNotes();
  const [search, setsearch] = useState("");

  const query = search.trim().toLowerCase();
  const filterednotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(query) ||
      note.content.toLowerCase().includes(query),
  );

  // notes are saved newest first, so oldest is just the reverse
  const sortednotes = [...filterednotes];
  if (settings.sort === "oldest") sortednotes.reverse();
  if (settings.sort === "title") {
    sortednotes.sort((a, b) => a.title.localeCompare(b.title));
  }

  return (
    <main className="dashboard">
      <Notesform />
      {error && <p className="note-form-error" role="alert">{error}</p>}
      <p className="totalmote">Total: {notes.length}</p>
      <input
        type="search"
        className="search-notes dashboard-search"
        aria-label="Search notes"
        placeholder="Search your notes..."
        value={search}
        onChange={(e) => setsearch(e.target.value)}
      />
      {notes.length > 0 && filterednotes.length === 0 ? (
        <p className="notes-empty">No notes match your search.</p>
      ) : (
        <Notelist notes={sortednotes} />
      )}
    </main>
  );
}

export default Dashboard;
