import { useState } from "react";

function Gender() {
  const [gender, setGender] = useState("MALE");
  const [city, setCity] = useState("delhi");

  return (
    <>
      <h1>Select your gender</h1>

      <input
        type="radio"
        checked={gender == "MALE"}
        onChange={(e) => setGender(e.target.value)}
        name="gender"
        value="MALE"
        id="male"
      />
      <label htmlFor="male">MALE</label>
      <br />
      <br />

      <input
        type="radio"
        checked={gender == "FEMALE"}
        onChange={(e) => setGender(e.target.value)}
        name="gender"
        value="FEMALE"
        id="female"
      />
      <label htmlFor="female">FEMALE</label>
      <br />
      <br />

      <h1>select : {gender}</h1>
      <br />
      <br />
      <h1>Select City</h1>
      <br />
      <select defaultValue="delhi" onChange={(e) => setCity(e.target.value)}>
        <option value="noida">noida</option>
        <option value="delhi">delhi</option>
        <option value="rajouri">rajouri</option>
        <option value="tilak">tilak</option>
      </select>
      <br />
      <h1>select : {city}</h1>
    </>
  );
}

export default Gender;
