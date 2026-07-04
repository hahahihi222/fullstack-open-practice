export default function FuncInObject() {
  const test = {
    name: "Maul",
    age: 22,
    greet: function () {
      console.log("Hello");
      return "Hello";
    },
  };
  test.increaseAge = function () {
    //menambah properti baru berupa method.
    return (this.age += 1);
    /*
      this akan mengakses properti milik test yang sudah ada.
     */
  };

  const year = new Date().getFullYear();

  return (
    <>
      <h1>
        {test.greet()}, my name is {test.name}
      </h1>
      <h2>And Now I'm {test.increaseAge()}</h2>
    </>
  );
}
