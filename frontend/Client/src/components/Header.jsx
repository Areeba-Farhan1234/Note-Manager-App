import React from "react";

const Header = () => {
  return (
    <header
      style={{
        background: "linear-gradient(135deg, #6a11cb, #2575fc, #2592ffff)",
        color: "#fff",
        padding: "20px 0",
        textAlign: "center",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        borderBottomLeftRadius: "10px",
        borderBottomRightRadius: "10px",
      }}
    >
      <h1 style={{ margin: 0, fontSize: "28px", letterSpacing: "1px" }}>
        📝 Note Manager App
      </h1>
    </header>
  );
};

export default Header;
