import React, { useState } from "react";
import { useNavigate } from "react-router";

export default function ApiUserAdd() {
  const [Name, setName] = useState("");
  const [Age, setAge] = useState("");
  const [Email, setEmail] = useState("");
  const navigate = useNavigate();

  const createuser = async () => {
    const url = "http://localhost:3000/users";
    let response = await fetch(url, {
      method: "post",
      body: JSON.stringify({ Name, Age, Email }),
    });
    response = await response.json();
    if (response) {
      alert("user added");
    }
    navigate("/list");
  };

  return (
    <>
      <input
        type=""
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />
      <br />
      <br />
      <input
        type=""
        onChange={(e) => setAge(e.target.value)}
        placeholder="Age"
      />
      <br />
      <br />
      <input
        type="email"
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <br />
      <br />
      <button onClick={createuser}>Add user</button>
    </>
  );
}
