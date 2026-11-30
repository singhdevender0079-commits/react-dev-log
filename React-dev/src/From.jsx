function onSubmissin(event){
// event.preventDefault();
console.log("form submitted");
}

export default function From(){
        let ButtonStyle={
        border:"1px solid",
backgroundColor:"red",
borderRadius:"10px",
width:"100px",
height:"50px"
    }
    return(
<>
    <form onSubmit={onSubmissin}>
        <input type="text" name="" id="" placeholder="enter any text" />
        <button style={ButtonStyle}>submit</button>
    </form>
</>
    );
}