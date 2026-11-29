import "./Amazon.css";
export default function Price({oldPrice,newPrice}){
    let oldStyle={
        textDecorationLine:"line-through",
    };
    let newStyle={
        fontWeight:"bold",
    };
return(
    <div className="Price">
    <p style={ oldStyle}> ₹ {oldPrice} </p>
    <pn style={newStyle}> ₹ {newPrice} </pn>
    </div>
);
}