import Price from "./Price";
import "./Amazon.css";
export default function AmazonProduct({title,idx}){
let oldPrice=["1200","12300","12000","45600"];
let newPrice=["1100","10000","15542","4545"];
let description=["1200 dpi","gaming laptop", "120fps","cooling chamber"];
    return(
        <div className="card">
<h3>{title}</h3>
<p>{description[idx]}</p>
<Price oldPrice={oldPrice[idx]} newPrice={newPrice[idx]}/>
        </div>
    )
}