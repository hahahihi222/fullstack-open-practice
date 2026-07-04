import React from "react";

export default function CounterLR() {
  const [counter, setCounter] = React.useState({
    left: 0,
    right: 0,
  });
  const leftHandler = () => {
    setCounter((prev) => {
      return {
        ...prev,
        left: prev.left + 1,
      };
    });
  };
  const rightHandler = () => {
    setCounter((prev) => {
      return {
        ...prev,
        right: prev.right + 1,
      };
    });
  };
  return (
    <div>
      <p>Left: {counter.left}</p>
      <p>Right: {counter.right}</p>
      <div>
        <button onClick={leftHandler}>Left</button>
        <button onClick={rightHandler}>Right</button>
      </div>
    </div>
  );
}
