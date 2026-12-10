import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
export default function Todo() {
    let [todo, setTodo] = useState([{work:"sample task",id:uuidv4()}]);
    let [task, setTask] = useState("");
    let addTask = () => {
        setTodo([...todo,{ work:task,id:uuidv4()}]);
        setTask("");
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
                        <li key={todos.id}>{todos.work}</li>
                    )

                    }
                </ul>

            </p>

        </div>
    )


}