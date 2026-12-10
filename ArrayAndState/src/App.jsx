import { useState } from 'react';
import Todo from './Todo';
import './App.css'
function App() {
  let [count, setcount] = useState({ blue: 0, green: 0, red: 0, yellow: 0 });
  let [arr, setArr] = useState(["No moves"]);
  function incYellow() {
    setcount({ ...count, yellow: count.yellow + 1 });

    // arr.push("Move 1");

    setArr([...arr, "New Move"]);
    console.log(arr);
  }

  function incRed() {
    setcount({ ...count, red: count.red + 1 });
  }

  function incGreen() {
    setcount({ ...count, green: count.green + 1 });
  }

  function incBlue() {
    setcount({ ...count, blue: count.blue + 1 });
  }
  return (

    <Todo />
  )
}
export default App