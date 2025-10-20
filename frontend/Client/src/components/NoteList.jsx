import React from "react";

const NoteList = ({ notes, onEdit, onDelete }) => {
  if (!notes.length) {
    return (
      <p style={{ textAlign: "center", color: "#777", marginTop: "20px" }}>
        No notes yet. Add your first one!
      </p>
    );
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "20px",
        width: "90%",
        maxWidth: "1000px",
        margin: "auto",
      }}
    >
      {notes.map((n) => (
        <div
          key={n._id}
          style={{
            background: "linear-gradient(145deg, #ffffff, #f3f3f3)",
            borderRadius: "14px",
            boxShadow:
              "6px 6px 12px rgba(0,0,0,0.1), -6px -6px 12px rgba(255,255,255,0.7)",
            padding: "20px",
            transition: "transform 0.2s ease, box-shadow 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-4px)";
            e.currentTarget.style.boxShadow =
              "8px 8px 20px rgba(0,0,0,0.15), -8px -8px 20px rgba(255,255,255,0.8)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow =
              "6px 6px 12px rgba(0,0,0,0.1), -6px -6px 12px rgba(255,255,255,0.7)";
          }}
        >
          <h3 style={{ color: "#222", marginBottom: "8px" }}>{n.title}</h3>
          <p style={{ color: "#555", marginBottom: "16px" }}>{n.content}</p>

          <div style={{ display: "flex", gap: "10px" }}>
            <button
              onClick={() => onEdit(n)}
              style={{
                background: "#ffdd57",
                border: "none",
                color: "#333",
                padding: "6px 12px",
                borderRadius: "8px",
                fontWeight: "500",
                cursor: "pointer",
                boxShadow: "0 3px 6px rgba(0,0,0,0.1)",
              }}
            >
              ✏️ Edit
            </button>
            <button
              onClick={() => onDelete(n._id)}
              style={{
                background: "#ff4b5c",
                border: "none",
                color: "#fff",
                padding: "6px 12px",
                borderRadius: "8px",
                fontWeight: "500",
                cursor: "pointer",
                boxShadow: "0 3px 6px rgba(255,75,92,0.3)",
              }}
            >
              🗑️ Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NoteList;
