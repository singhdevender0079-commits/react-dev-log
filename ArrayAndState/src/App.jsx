import { useState } from 'react'
import './App.css'
function App() {
  let [count, setcount]=useState({blue:0,green:0,red:0,yellow:0});
let [arr,setArr]=useState(["No moves"]);
function incYellow(){
  setcount({...count,yellow:count.yellow+1});

// arr.push("Move 1");

setArr([...arr,"New Move"]);
console.log(arr);
}

function incRed(){
  setcount({...count,red:count.red+1});
}

function incGreen(){
  setcount({...count,green:count.green+1});
}

function incBlue(){
  setcount({...count,blue:count.blue+1});
}
return (
    <>
<div>
<p>{arr}</p>

<p>count for yellow {count.yellow}</p>
<button  style={{background:"yellow",color:"black"}}  onClick={incYellow}>count +1</button>
<p>count for green {count.green}</p>
<button style={{background:"green"}} onClick={incGreen}>count +1</button>
<p>count for red {count.red}</p>
<button  style={{background:"red"}} onClick={incRed}>count +1</button>
<p>count for blue {count.blue}</p>
<button  style={{background:"blue"}} onClick={incBlue}>count +1</button>
</div>
    </>
  )
}
export default App