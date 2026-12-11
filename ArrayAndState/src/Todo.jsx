import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
export default function Todo() {
    let [todo, setTodo] = useState([{ work: "sample task", id: uuidv4() }]);
    let [task, setTask] = useState("");
    let addTask = () => {
        setTodo((prevTodo) => {
            return [...prevTodo, { work: task, id: uuidv4() }]
        });
        setTask("");
    };

    let deleteTask = (key) => {
        setTodo((prevTodos) =>
            prevTodos.filter((prevTodos) => prevTodos.id != key
            ));
    };
let updateTask =(key)=>{
setTodo((prevTask)=>
prevTask.map((todo)=>{
    if(todo.id===key){
    return{
        ...todo,
        work:todo.work.toUpperCase()
    };
    }

    else{
        return todo;
    }
})


)
}

    let updateTodo = (event) => {
        setTask(event.target.value);
    }
    return (
        <div>
            <input type="text" value={task} onChange={updateTodo} />
            <button onClick={addTask}>add Task</button>
            <hr />
            <h3>Tasks</h3>
            <p>
                <ul>
                    {todo.map((todos) =>
                        <>
                            <li key={todos.id}>{todos.work}</li>
                            <button onClick={() => deleteTask(todos.id)}>Delete</button>
                            <button onClick={()=>updateTask(todos.id)}>update</button>
                        </>
                    )}
                </ul>

            </p>

        </div>
    )


}