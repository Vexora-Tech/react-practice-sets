import { useState, useTransition } from "react";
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
import Routers from "./Routers.jsx";
import ApiData from "./Api.jsx";
import ApiLearn from "./ApiLearn.jsx";
import Validation from "./validation.jsx";
import Actionstate from "./Actionstate.jsx";
import Reducer from "./reducer.jsx";
import Lazyloading from "./Lazyloading.jsx";
import UseApi2 from "./UseApi2.jsx";
import UseAPi1 from "./UseAPi1.jsx";
import Header from "./redux/Header.jsx";

function App() {
  // const [Fruit, setFruit] = useState('apple')
  // const [count, setCount] = useState(0)

  // const handle = () => {
  //   setFruit('banana')
  //   setCount(count + 1)
  // }

  // const [display, setDisplay] = useState(true)

  // let obj = {
  //   name: "Vansh",
  //   age: 20,
  //   city: "New Delhi"
  // }

  // const userData = [
  //   { id: 1, name: "Vansh", skill: "React" },
  //   { id: 2, name: "John", skill: "Angular" },
  //   { id: 3, name: "Doe", skill: "Vue" },
  //   { id: 4, name: "Smith", skill: "Svelte" },
  // ];

  // const [color, setColor] = useState("black");

  // const [pending, startTransition] = useTransition();
  // const handle =  () => {
  //   startTransition(async () => {
  //     await new Promise((res) => setTimeout(res, 5000));
  //   });
  // };

  return (
    <>
      {/* <h1>{Fruit}:{count}</h1>  
      <h1>{count}</h1>
      <button onClick={handle}>Change Fruit</button> */}

      {/* <button onClick={() => setDisplay(!display)}>Toggle Display</button>
      {display && <h1>Hello World</h1>} */}

      {/* <Student user={obj} /> */}

      {/* {userData.map((data) => (
        <Data key={data.id} data={data} />
      ))} */}

      {/* clock */}
      {/* <select onChange={(e) => setColor(e.target.value)} defaultValue="black">
        <option value={"red"}>Red</option>
        <option value={"green"}>Green</option>
        <option value={"orange"}>Orange</option>
        <option value={"black"}>black</option>
      </select>
      <Clock color={color} /> */}

      {/* <button disabled={pending} onClick={handle}>
        click me
      </button> */}
      {/* 
      <Routers /> */}

      {/* <ApiLearn /> */}

      {/* <Validation /> */}

      {/* <Actionstate /> */}

      {/* <Reducer /> */}

      {/* <Lazyloading/> */}

      {/* <UseAPi1 /> */}

      <Header />
    </>
  );
}

export default App;
