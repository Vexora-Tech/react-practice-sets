import { useReducer } from "react";

const emptyData = {
  Name: "",
  Surname: "",
  Age: "",
  City: "",
  Password: "",
};

const reducer = (data, action) => {
  return { ...data, [action.type]: action.value };
};

export default function Reducer() {
  const [state, dispatch] = useReducer(reducer, emptyData);
  return (
    <>
      <h1>using useReducer</h1>
      <input
        type="text"
        placeholder="Name"
        onChange={(e) => dispatch({ value: e.target.value, type: "name" })}
      />
      <br />
      <br />
      <input
        type="text"
        placeholder="Surname"
        onChange={(e) => dispatch({ value: e.target.value, type: "surname" })}
      />
      <br />
      <br />
      <input
        type="text"
        placeholder="Age"
        onChange={(e) => dispatch({ value: e.target.value, type: "age" })}
      />
      <br />
      <br />
      <input
        type="text"
        placeholder="City"
        onChange={(e) => dispatch({ value: e.target.value, type: "city" })}
      />
      <br />
      <br />
      <input
        type="text"
        placeholder="Password"
        onChange={(e) => dispatch({ value: e.target.value, type: "password" })}
      />
      <br />
      <br />
      <button>Submit</button>
      <h1>filled details are here</h1>
      <h2>Name: {state.name}</h2>
      <h2>Surname: {state.surname}</h2>
      <h2>Age: {state.age}</h2>
      <h2>City: {state.city}</h2>
      <h2>Password: {state.password}</h2>
    </>
  );
}
