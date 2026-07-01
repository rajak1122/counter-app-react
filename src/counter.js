import { useState } from "react";

function Counter() {
  var [count, setCount] = useState(0);
  const [warning, setWarning] = useState(false);

  function increment() {
    setCount(count + 1);
    setWarning(false);
  }

  function decrement() {
    if (count > 0) {
      setCount(count - 1);
    }
    if (count === 0) {
      setWarning(true);
    }
  }

  function reset() {
    setCount(0);
    setWarning(true);
  }

  return (
    <div>
      <h1 style={{ textAlign: "center", marginTop: "20px" }}>
        Counter Application
      </h1>
      <h1 style={{ textAlign: "center", marginTop: "80px" }}>{count}</h1>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          gap: "10px",
        }}
      >
        <button
          style={{ cursor: "pointer", padding: "5px" }}
          onClick={increment}
        >
          Inc
        </button>
        <button
          style={{ cursor: "pointer", padding: "5px" }}
          onClick={decrement}
        >
          Dec
        </button>
        <button style={{ cursor: "pointer", padding: "5px" }} onClick={reset}>
          Reset
        </button>
      </div>
      {warning && (
        <p
          style={{
            color: "red",
            textAlign: "center",
            fontWeight: "bold",
            fontSize: "20px",
          }}
        >
          Minimum Limit reached...
        </p>
      )}
    </div>
  );
}

export default Counter;
