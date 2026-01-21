import { useState } from 'react'

function Value() {
const [value, setValue] = useState("");
    return (
    <>
      <h1>hello</h1>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="enter your name"
      />
      <h1>{value}</h1>
      <button onClick={() => setValue("")}>clear</button>
    </>
  );
}
export default Value;