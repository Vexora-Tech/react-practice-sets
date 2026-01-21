import React, { useState, lazy, Suspense } from "react";
const Reducer = lazy(() => import("./reducer.jsx"));

export default function Lazyloading() {
  const [load, setLoad] = useState(false);
  return (
    <>
      <h1>Lazy Loading</h1>
      <button onClick={() => setLoad(true)}>Load</button>
      <br />
      <br />
      <button onClick={() => setLoad(false)}>unload</button>
      {load ? (
        <Suspense fallback={<h3>loading...</h3>}>
          <Reducer />
        </Suspense>
      ) : null}
    </>
  );
}
