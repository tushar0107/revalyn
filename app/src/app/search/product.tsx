'use client';
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface ProductProps{
    product:any;
    key:number;
}

const Product:React.FC<ProductProps> = ({product})=>{
    const [liked,setLiked] = useState(false);

    return(
        <Link href={{ pathname: `/product/${product.id}`, query: { fromSearch: 'true' } }} className="product-card" key={product.key}>
            <div className="product-image">
                <img src={product.image} className="product-img" alt={product.name}></img>
                <div className="product-badge">New</div>
                <button className="wishlist-btn">
                {liked?<img src="/images/heart-pink.png" alt="" />:<img src="/images/heart.png" alt="" />}
                </button>
            </div>
            <div className="product-info">
                <h3 className="product-title">{product.name}</h3>
                <div className="product-price">
                <span className="price">{product.price}/-</span>
                </div>
                <button className="add-to-cart">Add to Cart</button>
            </div>
        </Link>
    );
}

export default Product;