import { useState } from 'react';
import LikeButton from './LikeButton';
import ButtonsUpdateSeprate from './ButtonsUpdateSeprate';
import ButtonsUpdateTogether from './ButtonsUpdateTogether'
import './App.css';

function App() {
// let [count,setcount]=useState(0);

// let incount=()=>{
//   setcount(count+1);
// }
return(
  <>
  {/* <h1>{count}</h1>
    <button onClick={incount}>Count</button> */}

    {/* <LikeButton/> */}


    <ButtonsUpdateSeprate/>
    <ButtonsUpdateSeprate/>

<h1>button update together</h1>
<ButtonsUpdateTogether/>
  </>
);
  
   
  
}

export default App
