import React, { Suspense } from "react";
import UseApi2 from "./UseApi2";

const fetchUsers = () =>
  fetch("https://dummyjson.com/users").then((response) => response.json());

const userResource = fetchUsers();

export default function UseAPi1() {
  return (
    <>
      <h1>User list</h1>
      <Suspense fallback={<div>Loading users...</div>}>
        <UseApi2 userResource={userResource} />
      </Suspense>
    </>
  );
}
