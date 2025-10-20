import React from "react";

const Footer = () => {
  return (
    <footer
      style={{
        textAlign: "center",
        marginTop: "40px",
        padding: "15px 0",
        fontSize: "14px",
        color: "#666",
        background: "rgba(255,255,255,0.7)",
        borderTop: "1px solid #eee",
        boxShadow: "0 -3px 8px rgba(0,0,0,0.05)",
      }}
    >
      © {new Date().getFullYear()} Note Manager | Built with 💜 by Areeba Farhan
    </footer>
  );
};

export default Footer;
