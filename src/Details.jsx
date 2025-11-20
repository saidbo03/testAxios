import React, { useState, useEffect } from "react";
import "./Details.css";
import { FaTimes } from "react-icons/fa";
import axios from "axios";
function Details({ close }) {
  const [user, setUser] = useState({});
  const [id, setId] = useState(0);

  async function fetchUser(idUser) {
    try {
      const res = await axios.get(
        `https://jsonplaceholder.typicode.com/users/${idUser}`
      );
      setUser(res.data);
    } catch (err) {
      console.log(err);
      setUser({});
    }
  }

  useEffect(() => {
    fetchUser(id);
  }, [id]);

  if (user.address) {
    return (
      <div className="Details">
        <p className="fermer" onClick={() => close(false)}>
          <FaTimes />
        </p>
        <h1>Details utilisateur</h1>
        <input
          type="number"
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder="Donner le id ex 1,2,3..."
          className="inputid"
        />
        <div className="carduser-details">
          <h3>
            <span className="title">id:</span>
            {user.id}{" "}
          </h3>
          <p>
            <span className="title">nom:</span>
            {user.name}{" "}
          </p>
          <p>
            <span className="title">email:</span>
            {user.email}{" "}
          </p>
          <p>
            <span className="title">telephone:</span> {user.phone}
          </p>
          <p>
            <span className="title">site web:</span>
            {user.website}{" "}
          </p>
          <div className="adresse">
            <p className="ville">
              <span className="title">ville:</span>
              {user.address.city}{" "}
            </p>
            <p className="rue">
              <span className="title">rue:</span>
              {user.address.street}{" "}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="Details">
      <p className="fermer" onClick={() => close(false)}>
        <FaTimes />
      </p>
      <h1>Details utilisateur</h1>
      <input
        type="number"
        value={id}
        onChange={(e) => setId(e.target.value)}
        placeholder="Donner le id ex 1,2,3..."
        className="inputid"
      />
      <p>Enter an ID to see details.</p>
    </div>
  );
}

export default Details;
