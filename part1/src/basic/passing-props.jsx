export default function PassingProps(props) {
  const people = [{ name: "maul" }, { name: "john mayer" }];
  console.log("Test", props);
  return (
    <div>
      <h1>Hello, {props.name}</h1>
      <p>Hello, {people[1].name}</p>
    </div>
  );
}
