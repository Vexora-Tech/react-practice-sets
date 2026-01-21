import Student from "./student.jsx";
import Value from "./value.jsx";
import Skills from "./skills.jsx";
import Gender from "./gender.jsx";
import User from "./loops.jsx";
import Data from "./userComponent.jsx";
import Clock from "./Clock.jsx";
import UserCounter from "./userCounter.jsx";
import Updating from "./UpdatingName.jsx";
import Using from "./usingToggle.jsx";
import UserData from "./UserData.jsx";
import UserDetails from "./UserDetails.jsx";

import { Route, Routes, Link } from "react-router";

function Routers() {
  return (
    <>
      <nav>
        <Link to="/">Updating Name</Link> | <Link to="/value">Value</Link> |{" "}
        <Link to="/skills">Skills</Link> | <Link to="/gender">Gender </Link> |{" "}
        <Link to="/loops">Loops</Link> |<Link to="/clock">Clock</Link> |{" "}
        <Link to="/counter">Counter</Link> |{" "}
        <Link to="/using">UsingToggle</Link> |
        <Link to="/UserData">UserData</Link> |{" "}
      </nav>
      <br />
      <Routes>
        <Route path="/" element={<Updating />}>
          <Route path="/value" element={<Value />} />
        </Route>
        <Route path="/skills" element={<Skills />} />
        <Route path="/gender" element={<Gender />} />
        <Route path="/loops" element={<User />} />
        <Route path="/data" element={<Data />} />
        <Route path="/clock" element={<Clock />} />
        <Route path="/counter" element={<UserCounter />} />
        <Route path="/using" element={<Using />} />
        <Route path="/UserData" element={<UserData />} />
        <Route path="/UserData/:id/:name?" element={<UserDetails />} />
      </Routes>
    </>
  );
}
export default Routers;
