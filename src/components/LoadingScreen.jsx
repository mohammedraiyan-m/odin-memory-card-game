import React from "react";
import aotLogo from "../assets/logo.png";

export default function LoadingScreen() {
  return (
    <div className="loading-screen">
      <div className="loading-logo">
        <img src={aotLogo} alt="aot logo" />
      </div>
      <h2 className="loading-text">Mobilizing the scouts...</h2>
      <div className="loading-bar">
        <div className="loading-progress"></div>
      </div>
    </div>
  );
}
