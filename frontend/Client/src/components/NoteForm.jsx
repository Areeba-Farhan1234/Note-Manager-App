import { useState, useEffect } from "react";

const NoteForm = ({ onAdd, onUpdate, editing }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (editing) {
      setTitle(editing.title);
      setContent(editing.content);
    }
  }, [editing]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return alert("Title required");
    editing
      ? onUpdate(editing._id, { title, content })
      : onAdd({ title, content });
    setTitle("");
    setContent("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        background: "rgba(255,255,255,0.8)",
        backdropFilter: "blur(10px)",
        borderRadius: "16px",
        boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
        padding: "50px 50px",
        margin: "40px auto",
        width: "96%",
        height: "350px",
        maxWidth: "600px",
        transition: "transform 0.3s ease",
      }}
    >
      <h2 style={{ marginBottom: "12px", color: "#222", fontWeight: "600" }}>
        {editing ? "Edit Note" : "Add a New Note"}
      </h2>

      <div style={{ marginBottom: "15px" }}>
        <label
          style={{ display: "block", fontWeight: "500", marginBottom: "6px" }}
        >
          Title
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter title..."
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "10px",
            border: "1px solid #ccc",
            boxShadow: "inset 0 2px 4px rgba(0,0,0,0.05)",
            fontSize: "15px",
            outline: "none",
          }}
        />
      </div>

      <div style={{ marginBottom: "18px" }}>
        <label
          style={{ display: "block", fontWeight: "500", marginBottom: "6px" }}
        >
          Content
        </label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Enter content..."
          rows="4"
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "10px",
            border: "1px solid #ccc",
            boxShadow: "inset 0 2px 4px rgba(0,0,0,0.05)",
            fontSize: "15px",
            outline: "none",
            resize: "none",
          }}
        />
      </div>

      <button
        type="submit"
        style={{
          background: "linear-gradient(135deg, #6a11cb, #2575fc)",
          color: "#fff",
          border: "none",
          padding: "10px 20px",
          borderRadius: "10px",
          fontWeight: "600",
          cursor: "pointer",
          boxShadow: "0 4px 10px rgba(37,117,252,0.3)",
          transition: "all 0.3s ease",
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.transform = "translateY(-2px)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.transform = "translateY(0)")
        }
      >
        {editing ? "Update Note" : "Add Note"}
      </button>
    </form>
  );
};

export default NoteForm;
