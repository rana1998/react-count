import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: "2rem", fontFamily: "system-ui, sans-serif" }}>
      <h1>Simple Counter</h1>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <button
        onClick={() => setCount(count + 1)}
        style={{ marginLeft: "0.5rem" }}
      >
        Increment
      </button>
    </div>
  );
}

export default App;

