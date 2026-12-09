import { useState } from 'react';
export default function Todo(){
let [todo,setTodo]=useState([""]);
let [task,setTask]=useState("");

let addTask=()=>{
    setTodo([...todo,task]);
      setTask("");
}
 let updateTodo =(event)=>{
    setTask(event.target.value);
  
 }
return(
<div>
<input type="text" value={task} onChange={updateTodo} />
<button onClick={addTask}>add Task</button>
<hr />
<h3>Tasks</h3>
<p>
    <ul>
{todo.map((todos)=>
  <li>{todos}</li>
)

}
</ul>

</p>

</div>
)


}