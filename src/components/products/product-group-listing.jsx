import { useState } from "react";
import ProductItems from "./product-items";

const items = [ "Lipstick", "Foundation", "Sunscreen"];

function ProductGroupListing() {
   /* function hari(flag){
        return flag ? <h2>Cosmetics</h2> : <h2>Footwear</h2>;
    }
    const flag = false;
    return (
        <div>
         { hari(flag)}
         <ProductItems listnames = {items}/>
        </div>
    ); */

    const [count, setCount] = useState(0);
    const increment = () => {
        setCount(prev => prev + 1);
    }
    const decrement = () => {
        setCount((prev)=>{return prev - 1});
    }
    return(
        <div>
            <button onClick = {increment}>+</button>
            <p>{count}</p>
            <button onClick = {decrement}>-</button>
        </div>
    )
}
export default ProductGroupListing;