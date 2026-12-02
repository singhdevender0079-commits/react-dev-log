import { useState } from 'react';
import LikeButton from './LikeButton';
import ButtonsUpdateSeprate from './ButtonsUpdateSeprate';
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
  </>
);
  
   
  
}

export default App
