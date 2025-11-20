import React from "react";

function Card({ info }) {
  return (
    <div className="carduser">
      <h3><span className="title">nom:</span> {info.name}</h3>
      <p><span className="title">email:</span> {info.email}</p>
      <div className="adresse">
        <p className="ville"><span className="title">ville:</span> {info.address.city}</p>
        <p className="rue"><span className="title">rue:</span> {info.address.street}</p>
      </div>
    </div>
  );
}

export default Card;
