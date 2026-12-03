import { useState } from 'react';
export default function ButtonsUpdateTogether(){

    let [btn,setbtn]=useState(0);

    function update(){
        setbtn(btn+1);
    }
return(
    <> 
   
     <button onClick={update}>
count {btn}
    </button>

       <button onClick={update}>
count {btn}
    </button>
    </>
  
);
}