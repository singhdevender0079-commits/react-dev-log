import { useState, useEffect } from "react";

export default function useEffects(){
let [count ,setcount]=useState(0);
let Incount=()=>{
setcount((CurrCount)=>CurrCount+1);
}

useEffect(()=>{
    console.log("Effects are added");
})

    return(<>
<h1>count = {count}</h1>
<button onClick={Incount}>1+</button>
</>
)

}