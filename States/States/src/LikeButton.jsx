import { useState } from 'react';
export default function LikeButton(){
let [like,setlike]=useState(false);
let togle=()=>{
    setlike(!like);
}
let styles={
    color:"red",
    fontSize:"100px",
 marginTop:"300px"
};
let commonStyle={
      fontSize:"40px",
    marginTop:"300px"
};
return( 
<>
<p onClick={togle}>
    {like?(
<i class="fa-solid fa-heart" style={styles }></i>
    )
: (<i class="fa-solid fa-heart" style={commonStyle}></i>)
}
</p>
</>
);
}
