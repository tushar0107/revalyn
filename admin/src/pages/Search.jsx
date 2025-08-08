import { useState } from "react";
import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";


export const Search = ()=>{
    const location = useLocation();
    const [products,setProducts] = useState([location.state[0],location.state[0],location.state[0],location.state[0]]);


    useEffect(()=>{
        console.log(products);
    },[]);

    return (
        <div id="products-container">
        {
            products.map((prod,ind)=>{
                return(
                    <Link to={"/product/"+prod.id} state={prod} className="product-card" key={ind}>
                        <img src={prod.image} className="product-img" alt={prod.image}></img>
                        <div className="product-details">
                            <span className="price">
                                {prod.price}/-
                            </span>
                            <span className="product-name">
                                {prod.name}
                            </span>
                        </div>
                        <div className="like-btn"><img src="/images/heart.png" alt=""></img></div>
                    </Link>
                )
            })
        }
        </div>
    );
}