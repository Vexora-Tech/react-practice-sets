import { useState } from "react";

function Skills() {
  const [skills, setSkills] = useState([]);
  const handle = (e) => {
    if (e.target.checked) {
      setSkills([...skills, e.target.value]);
    } else {
      setSkills([skills.filter((skill) => skill !== e.target.value)]);
    }
  };
  return (
    <>
      <h1>Select your skills</h1>
      <input onChange={handle} type="checkBox" id="php" value="PHP" />
      <label htmlFor="php">PHP</label>
      <br />
      <br />

      <input onChange={handle} type="checkBox" id="js" value="JS" />
      <label htmlFor="js">JS</label>
      <br />
      <br />

      <input onChange={handle} type="checkBox" id="java" value="JAVA" />
      <label htmlFor="java">JAVA</label>
      <br />
      <br />

      <input onChange={handle} type="checkBox" id="node" value="NODE" />
      <label htmlFor="node">NODE</label>
      <br />
      <br />
      <h2>Your skills are: {skills.join(" ")}</h2>
    </>
  );
}

export default Skills;
