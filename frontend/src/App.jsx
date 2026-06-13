import { useEffect, useState } from "react";

const API_URL = "http://localhost:3000/api/notes";

function App() {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState("");
  const [message, setMessage] = useState("");

  // useEffect runs when the page first opens.
  useEffect(() => {
    getNotes();
  }, []);

  // GET request: ask the backend for notes.
  function getNotes() {
    fetch(API_URL)
      .then((response) => response.json())
      .then((data) => {
        setNotes(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        setMessage("Could not load notes. Is the backend running?");
      });
  }

  // POST request: send a new note to the backend.
  function addNote(event) {
    event.preventDefault();

    if (newNote.trim() === "") {
      setMessage("Please type a note first.");
      return;
    }

    fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ text: newNote })
    })
      .then((response) => response.json())
      .then(() => {
        setNewNote("");
        setMessage("Note added.");
        getNotes();
      })
      .catch(() => {
        setMessage("Could not add note.");
      });
  }

  // DELETE request: tell the backend which note id to delete.
  function deleteNote(id) {
    fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    })
      .then((response) => response.json())
      .then(() => {
        setMessage("Note deleted.");
        getNotes();
      })
      .catch(() => {
        setMessage("Could not delete note.");
      });
  }

  return (
    <main className="app">
      <section className="notes-panel">
        <h1>Simple Notes App</h1>
        <p className="subtitle">React frontend + Express backend + MySQL database</p>

        <form className="note-form" onSubmit={addNote}>
          <input
            value={newNote}
            onChange={(event) => setNewNote(event.target.value)}
            placeholder="Type a note"
          />
          <button type="submit">Add</button>
        </form>

        {message && <p className="message">{message}</p>}

        <ul className="notes-list">
          {Array.isArray(notes) && notes.map((note) => (
            <li key={note.id}>
              <span>{note.text}</span>
              <button type="button" onClick={() => deleteNote(note.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default App;
