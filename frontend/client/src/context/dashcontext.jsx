import { createContext, useEffect, useState } from "react";
import * as notesApi from "../features/notes/notesapi.js";

const SETTINGS_KEY = "mynotes-settings";
const defaultsettings = { sort: "newest", confirmDelete: true, theme: "light" };

function loadsettings() {
  try {
    const saved = localStorage.getItem(SETTINGS_KEY);
    return saved ? { ...defaultsettings, ...JSON.parse(saved) } : defaultsettings;
  } catch {
    return defaultsettings;
  }
}

export const NotesContext = createContext(null);

export function NotesProvider({ children }) {
  const [notes, setNotes] = useState([]);
  const [error, setError] = useState("");
  const [settings, setSettings] = useState(loadsettings);

  useEffect(() => {
    notesApi
      .getNotes()
      .then(setNotes)
      .catch(() => setError("Could not load notes"));
  }, []);

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    document.documentElement.dataset.theme = settings.theme;
  }, [settings.theme]);

  async function addNote(title, content) {
    try {
      const saved = await notesApi.createNote({ title, content });
      setNotes((prev) => [saved, ...prev]);
      setError("");
      return true;
    } catch {
      setError("Could not add note");
      return false;
    }
  }

  async function updateNote(id, changes) {
    try {
      const current = notes.find((note) => note.id === id);
      const saved = await notesApi.updateNote(id, { ...current, ...changes });
      setNotes((prev) => prev.map((note) => (note.id === id ? saved : note)));
      setError("");
      return true;
    } catch {
      setError("Could not update note");
      return false;
    }
  }

  async function deleteNote(id) {
    try {
      await notesApi.deleteNote(id);
      setNotes((prev) => prev.filter((note) => note.id !== id));
      setError("");
    } catch {
      setError("Could not delete note");
    }
  }

  async function clearNotes() {
    for (const note of notes) {
      await deleteNote(note.id);
    }
  }

  function updateSettings(changes) {
    setSettings((prev) => ({ ...prev, ...changes }));
  }

  return (
    <NotesContext.Provider
      value={{
        notes,
        error,
        addNote,
        updateNote,
        deleteNote,
        clearNotes,
        settings,
        updateSettings,
      }}
    >
      {children}
    </NotesContext.Provider>
  );
}
