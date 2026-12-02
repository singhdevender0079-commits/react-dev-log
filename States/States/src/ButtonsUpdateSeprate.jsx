import { useState } from 'react';

export default function ButtonsUpdateSeprate(){

    let [btn,setbtn]=useState(0);

    function update(){
        setbtn(btn+1);
    }
return(
    <> 
   
     <button onClick={update}>
count {btn}
    </button>
    </>
  
);
}