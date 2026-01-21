import { useParams, Link } from "react-router";
function UserDetails() {
  const param = useParams();

  return (
    <div>
      <h1>User Details Component</h1>
      <h2>ID is: {param.id}</h2>
      <Link to="/UserData/">Back to User Data</Link>
    </div>
  );
}
export default UserDetails;
