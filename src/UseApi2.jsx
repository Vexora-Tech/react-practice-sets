import { use } from "react";

export default function UseApi2({ userResource }) {
  const data = use(userResource);

  return (
    <>
      {data.users.map((user) => (
        <h3 key={user.id}>
          {user.firstName} {user.lastName}
        </h3>
      ))}
    </>
  );
}
