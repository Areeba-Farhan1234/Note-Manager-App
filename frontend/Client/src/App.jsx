import React, { useState, useEffect } from "react";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import Header from "./components/Header";
import Footer from "./components/Footer";
import api from "./api";

const App = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(null); // unified name

  const fetchNotes = async () => {
    setLoading(true);
    try {
      const res = await api.get("/notes");
      setNotes(res.data);
    } catch (error) {
      console.error("Failed to fetch notes", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const addNote = async (data) => {
    setLoading(true);
    try {
      const res = await api.post("/notes", data);
      setNotes((prev) => [res.data, ...prev]);
    } catch (error) {
      console.error("Failed to add note", error);
    }
    setLoading(false);
  };

  const updateNote = async (id, data) => {
    setLoading(true);
    try {
      const res = await api.put(`/notes/${id}`, data);
      setNotes((prev) => prev.map((n) => (n._id === id ? res.data : n)));
      setEditing(null);
    } catch (error) {
      console.error("Failed to update note", error);
    }
    setLoading(false);
  };

  const deleteNote = async (id) => {
    setLoading(true);
    try {
      await api.delete(`/notes/${id}`);
      setNotes((prev) => prev.filter((n) => n._id !== id));
    } catch (error) {
      console.error("Failed to delete note", error);
    }
    setLoading(false);
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f7f9fc" }}>
      <Header />
      <main style={{ padding: "20px", maxWidth: "700px", margin: "auto" }}>
        {loading && <p>Loading...</p>}
        <NoteForm onAdd={addNote} onUpdate={updateNote} editing={editing} />
        <NoteList notes={notes} onEdit={setEditing} onDelete={deleteNote} />
      </main>

      <Footer />
    </div>
  );
};

export default App;
