import AmazonProduct from "./AmazonProdut";
import "./Amazon.css";
export default function AmazonProductTab(){
return(
    <div className="tab">
<AmazonProduct title="Logitech mouse" idx="0"/>
<AmazonProduct title=" Asus tuf" idx="1"/>
<AmazonProduct title=" infinx mobile" idx="2"/>
<AmazonProduct title=" apple mobile" idx="3"/>
    </div>
);
}