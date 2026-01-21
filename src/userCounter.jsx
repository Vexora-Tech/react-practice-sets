import { useState } from "react";

function UserCounter() {
  const [users, setUsers] = useState([]);
  const [user, setUser] = useState("");
  const handle = () => {
    setUsers([...users, user]);
  };

  const total = users.length;
  const lastUser = users[users.length - 1];
  const uniqueUsers = new Set(users);
  

  return (
    <>
      <h1>Total user: {total}</h1>
      <h1>Last user : {lastUser}</h1>
      <h1>Unique total user : {uniqueUsers.size}</h1>
      <input
        type="text"
        onChange={(e) => setUser(e.target.value)}
        placeholder="Enter an User"
      />
      <br />
      <br />
      <button onClick={handle}>add user</button>
      {users.map((u, index) => (
        <h1 key={index}>{u}</h1>
      ))}
    </>
  );
}

export default UserCounter;
