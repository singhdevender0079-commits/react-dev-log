import { useState } from 'react'
export default function Form() {

    let [data, setdata] = useState({

        username: "",
        fullname: ""
    });

    let usernameChange = (event) => {
        setdata((currdata) => {
            return {
                ...currdata, [event.target.name]: event.target.value
            }
        })
    }

    let handleSubmit = (event) => {
        event.preventDefault();
        console.log(data);
        setdata({
            username: "",
            fullname: ""
        })
    }
    return (
        <form>
            <label htmlFor="username">Username</label>
            <input type="text" name="username" id="username" onChange={usernameChange} value={data.username} />
            <label htmlFor="fullname">Enter full name</label>
            <input type="text" name="fullname" id="fullname" onChange={usernameChange} value={data.fullname} />
            <button onClick={handleSubmit}>submit</button>
        </form>
    )
}