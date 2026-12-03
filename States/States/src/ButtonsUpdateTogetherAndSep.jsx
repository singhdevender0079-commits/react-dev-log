import { useState } from 'react';

export default function ButtonsUpdateTogetherAndSep(){
    let [btn1,btn1set]=useState(0);
    let [btn2,btn2set]=useState(0);

function btn1up(){
    btn1set(btn1+1);
}

function btn2up(){
    btn2set(btn2+1);
}

function Mainbtn(){
    btn1set(btn1+1);
      btn2set(btn2+1);
}

return(
    <>
    <button onClick={Mainbtn}>Update both</button>
    <h2>childtbn</h2>
    <button onClick={btn1up}>btn1 {btn1}</button>
    <button onClick={btn2up}>btn1 {btn2}</button>d
  
    </>
);


}