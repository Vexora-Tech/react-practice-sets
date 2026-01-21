import { Link } from "react-router";

function UserData() {
  const Data = [
    { id: 1, name: "Vansh", skill: "React" },
    { id: 2, name: "John", skill: "Angular" },
    { id: 3, name: "Doe", skill: "Vue" },
    { id: 4, name: "Smith", skill: "Svelte" },
  ];
  return (
    <>
      <h1>User Data Component</h1>

      {Data.map((user, index) => (
        <div key={index}>
          <h2>
            <Link to={"/UserData/" + user.id}>{user.name}</Link>
          </h2>
        </div>
      ))}

      {Data.map((user, index) => (
        <div key={index}>
          <h2>
            <Link to={"/UserData/" + user.id + "/" + user.name}>
              {user.name}
            </Link>
          </h2>
        </div>
      ))}
    </>
  );
}
export default UserData;
