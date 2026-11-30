function handleOver(){
    console.log("Hover");
}
function doubleclick(){
    console.log("you double clicked me");
}

export default function NonClickEvent(){
       let ButtonStyle={
        border:"1px solid",
backgroundColor:"red",
borderRadius:"10px",
width:"100px",
height:"50px"
    }
return(
    <div>
        <button onMouseOver={handleOver} style={ButtonStyle}>Hover on me!</button>
        <button onDoubleClick={doubleclick} style={ButtonStyle}>double click me to see</button>
    </div>
)
}