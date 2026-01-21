import { useState } from "react";
import { Outlet, Link } from "react-router";

function Updating() {
  const [data, setData] = useState(["anil", "vani", "daman", "yash"]);
  const [ageData, setAgeData] = useState([
    { name: "vani", age: "29" },
    { name: "mana", age: "90" },
    { name: "mana", age: "11" },
    { name: "mana", age: "22" },
    { name: "mana", age: "21" },
  ]);

  const handleName = (name) => {
    data[data.length - 1] = name;
    setData([...data]);
  };

  const handleAge = (name) => {
    ageData[ageData.length - 1].name = name;
    setAgeData([...ageData]);
  };
  return (
    <>
      <input
        type="text"
        onChange={(e) => handleName(e.target.value)}
        placeholder="update name"
      />
      <br />
      {data.map((item, index) => (
        <h1 key={index}>{item}</h1>
      ))}
      <input
        type="text"
        onChange={(e) => handleAge(e.target.value)}
        placeholder="update age"
      />
      {ageData.map((items, ind) => (
        <h1 key={ind}>{items.name}</h1>
      ))}
      <Link to="/value">
        <h2>Value</h2>
      </Link>
      <Outlet />
    </>
  );
}

export default Updating;
