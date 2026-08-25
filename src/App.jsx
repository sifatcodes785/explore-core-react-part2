import Batsman from "./batsman";
import Users from "./Users";
import "./App.css";
import { Suspense } from "react";

const fetchUsers = fetch("https://jsonplaceholder.typicode.com/users").then(
  (res) => res.json()
);

function App() {
  function handleClick() {
    alert("I am Cliked.");
  }

  const handleClick2 = () => {
    alert("Cliked2");
  };

  const handleAdd5 = (num) => {
    const newNum = num + 5;
    alert(newNum);
  };

  <h3>Vite + React</h3>;

  return (
    <>
      <h1>Vite + React</h1>
      <Suspense fallback={<h3>Loading...</h3>}>
        <Users fetchUsers={fetchUsers}></Users>
      </Suspense>
      <Batsman></Batsman>
      <button onClick={handleClick}>Click Me</button>

      <button onClick={handleClick2}>Click Me2</button>

      <button onClick={() => alert("Clicked3")}>Click Me3</button>

      <button onClick={() => handleAdd5(10)}>Click Add 5</button>
    </>
  );
}

export default App;
