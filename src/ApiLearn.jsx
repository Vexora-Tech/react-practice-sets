import { Route, Routes } from "react-router";
import ApiData from "./Api";
import { NavLink } from "react-router";
import ApiUserAdd from "./ApiUserAdd";
import ApiEdit from "./ApiEdit";

function ApiLearn() {
  return (
    <>
      <div style={{ display: "flex" }}>
        <NavLink style={{ margin: "10px" }} to="/list">
          <h3>user list</h3>
        </NavLink>
        <NavLink style={{ margin: "10px" }} to="/add">
          <h3>add user</h3>
        </NavLink>
      </div>
      <Routes>
        <Route path="/list" element={<ApiData />} />
        <Route path="/add" element={<ApiUserAdd />} />
        <Route path="/edit/:id" element={<ApiEdit />} />
      </Routes>
    </>
  );
}

export default ApiLearn;
