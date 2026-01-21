import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

export default function ApiEdit() {
  const { id } = useParams();
  const [Name, setName] = useState("");
  const [Age, setAge] = useState("");
  const [Email, setEmail] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    getuser();
  }, []);

  const getuser = async () => {
    const url = "http://localhost:3000/users/" + id;
    let response = await fetch(url);
    response = await response.json();
    setName(response.Name);
    setAge(response.Age);
    setEmail(response.Email);
  };

  const edituser = async () => {
    const url = "http://localhost:3000/users/" + id;
    let response = await fetch(url, {
      method: "put",
      body: JSON.stringify({ Name, Age, Email }),
    });
    response = await response.json();
    if (response) {
      alert("updated");
    }
    navigate("/list");
  };

  return (
    <>
      <h1>edit user</h1>
      <input
        type=""
        value={Name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />
      <br />
      <br />
      <input
        type=""
        value={Age}
        onChange={(e) => setAge(e.target.value)}
        placeholder="Age"
      />
      <br />
      <br />
      <input
        type="email"
        value={Email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <br />
      <br />
      <button onClick={edituser}>submit</button>
    </>
  );
}
