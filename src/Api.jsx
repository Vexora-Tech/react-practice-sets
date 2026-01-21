import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router";
import ApiEdit from "./ApiEdit";

function ApiData() {
  const [Data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    FetchData();
  }, []);

  async function FetchData() {
    let response = await fetch("http://localhost:3000/users");
    response = await response.json();
    setData(response);
    setLoading(false);
  }

  const deleteuser = async (id) => {
    const url = "http://localhost:3000/users";
    let response = await fetch(url + "/" + id, {
      method: "delete",
    });
    response = await response.json();
    if (response) {
      alert("user deleted");
      FetchData();
    }
  };

  const edituser = async (id) => {
    navigate("/edit" + "/" + id);
  };

  return (
    <>
      <h1>Users Data</h1>
      {!loading ? (
        Data.map((item) => (
          <div key={item.id}>
            <h2>
              {item.Name} {item.Age}
            </h2>
            <p>{item.Email}</p>
            <div>
              <button
                style={{ marginRight: "10px" }}
                onClick={() => deleteuser(item.id)}
              >
                delete
              </button>
              <button onClick={() => edituser(item.id)}>edit</button>
            </div>
            <hr />
          </div>
        ))
      ) : (
        <h1>Loading...</h1>
      )}
    </>
  );
}
export default ApiData;
