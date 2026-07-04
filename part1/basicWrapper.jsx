import PassingProps from "./src/basic/passing-props";
import FuncInObject from "./src/basic/FuncInObject";
import CounterLR from "./src/basic/CounterLR";
import FunctionReturnFunction from "./src/basic/FunctionReturnFunction";

export default function BasicWrapper() {
  return (
    <section className="basic-wrapper">
      {/* <PassingProps name={"Maul"} />
      <FuncInObject /> */}
      <PassingProps name={"Maul"} />
    </section>
  );
}
