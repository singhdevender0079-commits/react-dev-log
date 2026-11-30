function doSomething(){
    console.log("button was clicked");
}
export default function ClickEvent(){
    let ButtonStyle={
        border:"1px solid",
backgroundColor:"red",
borderRadius:"10px",
width:"100px",
height:"50px"
    }
    return(
        <div>
            <button onClick={doSomething} style={ButtonStyle}>click me!</button>
        </div>
    )
}