import { useState,useEffect } from "react";

export default function RandomJoke(){
// let api ="https://official-joke-api.appspot.com/random_joke";

let [joke,setjoke]=useState({});

 let api = "https://v2.jokeapi.dev/joke/Any";
const getNewJoke=async ()=>{
    let  response=await fetch(api);
    let jsonResponse= await response.json();
    console.log(jsonResponse);
    setjoke(jsonResponse);
}

useEffect(()=>{
    getNewJoke();

},[]);


return(
<>
<div>
{joke.type === "single" ? (
    <h1>{joke.joke}</h1>
) : (
    <>
        <h1>{joke.setup}</h1>
        <h2>{joke.delivery}</h2>
    </>
)}

<button onClick={getNewJoke}>new Joke</button>
</div>
</>
)
}










