import React, { useState } from "react";

export default function Validation() {
  const [name, setName] = useState("");
  const [nameErr, setNameErr] = useState("");

  const [pass, setPass] = useState("");
  const [PassErr, setPassErr] = useState("");

  const handleName = (e) => {
    if (e.target.value.length > 5) {
      setNameErr("only 5 characters are allowed");
    } else {
      setNameErr("");
    }
  };

  const handlePass = (e) => {
    let regex = /^[A-Z0-9]+$/i;
    if (regex.test(e.target.value)) {
      setPassErr();
    } else {
      setPassErr("only numbers and alphabets are allowed");
    }
  };
  return (
    <>
      <h1>login page</h1>
      <input type="text" placeholder="Name" onChange={handleName} />
      <span>{nameErr && nameErr}</span>
      <br />
      <br />
      <input type="text" placeholder="Password" onChange={handlePass} />
      <span>{PassErr && PassErr}</span>
      <br />
      <br />
      <button disabled={nameErr || PassErr}>login</button>
    </>
  );
}
