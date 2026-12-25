import { useState } from "react"

export default function Comments(){
    let [data,setdata]=useState({
username:"",
rating:"",
remark:""

    });

    let OnChange=(event)=>{
setdata((currdata)=>{
    return{
        ...currdata,[event.target.name]:event.target.value
    }
})
    }

let onsubmit=(event)=>{
     event.preventDefault();
        console.log(data);
        setdata({
            username: "",
            rating:"",
            remark:""
        })
}

    return(
    <form >   
<label htmlFor="username"></label>
        <input type="text" name="username" id="username" value={data.username} onChange={OnChange}/>
        <label htmlFor=""></label>
        <input type="number" min={1} max={5} name="rating" id="rating" value={data.rating} onChange={OnChange} />
    <label htmlFor="remark">give comment</label>
    <textarea name="remark" id="remark" value={data.remark} onChange={OnChange}></textarea>
    <button onClick={onsubmit}>submit</button>
        </form>)

    
}