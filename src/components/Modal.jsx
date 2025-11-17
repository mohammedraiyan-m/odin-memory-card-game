import React from "react";
import aotLogo from "../assets/logo.png";

export default function Modal({ title, message, onClose }) {
  return (
    <div className="modal" style={{ display: "flex" }}>
      <div className="modal-content">
        <img src={aotLogo} alt="Survey Corps Logo" className="modal-logo" />
        <h2>{title}</h2>
        <p>
          <i>{message}</i>
        </p>
        <button onClick={onClose}>Play Again</button>
      </div>
    </div>
  );
}
