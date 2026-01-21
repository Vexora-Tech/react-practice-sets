// ...existing code...
import React from "react";
import { useActionState } from "react";

export default function Actionstate() {
  const handleState = (prevData, formData) => {
    const name = formData.get("name");
    const pass = formData.get("pass");
    const regex = /^[A-Z0-9]+$/i;

    if (name.length > 5) {
      return { error: "maximum 5 characters allowed", name, pass };
    } else if (!regex.test(pass)) {
      return { error: "only numbers and alphabets are allowed", name, pass };
    } else {
      return { message: "logged in", name, pass };
    }
  };
  const [data, action, pending] = useActionState(handleState);
  console.log(data);
  return (
    <>
      <h1>UseActionstate Login Page</h1>
      {<span>{data?.message}</span>}
      {<span>{data?.error}</span>}
      <form action={action}>
        <input
          type="text"
          name="name"
          defaultValue={data?.name}
          placeholder="Name"
        />
        <br />
        <br />
        <input
          type="text"
          name="pass"
          defaultValue={data?.pass}
          placeholder="Password"
        />
        <br />
        <br />
        <button>Login</button>
      </form>
    </>
  );
}
// ...existing code...
