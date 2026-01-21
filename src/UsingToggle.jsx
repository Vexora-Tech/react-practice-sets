import useToggle from "./useToggle";

export default function Using() {
  const [value, Togglevalue] = useToggle(true);

  return (
    <>
      <button onClick={Togglevalue}>toggle</button>
      <button onClick={() => Togglevalue(false)}>hide</button>
      <button onClick={() => Togglevalue(true)}>show</button>
      {value ? <h1>baba</h1> : null}
    </>
  );
}
