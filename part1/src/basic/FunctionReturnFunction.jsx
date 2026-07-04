import React from "react";

export default function FunctionReturnFunction() {
  const [hello, setHello] = React.useState("");
  const greet = (hello) => {
    const doGreet = () => {
      setHello(`Hello, ${hello}`);
    };
    return doGreet;
  };

  return (
    <div>
      <h1>{hello}</h1>
      <button onClick={greet("User")}>Click</button>
    </div>
  );
}
