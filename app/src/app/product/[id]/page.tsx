import { notFound } from "next/navigation";
import { AddToCartBtn, LikeBtn, ShareBtn } from "@/components/Buttons";
import Link from "next/link";
import { apiurl } from "@/components/Utilities";

const apiurl = 'https://tutorial-1234.netlify.app/.netlify/functions/api';

export async function generateMetadata(props:{params: Promise<{ id: string }>}){
    const { id } = await props.params;
    console.log('in products/id/page');
    const res = await fetch(`${apiurl}/products/get/${id}`,{cache:'no-store'});
    console.log(res);
    if(!res.ok) return null;

    const data = await res.json();
    const product = data.result;

    return {
        title: product.name,
        description: product.description?.slice(0,150) || 'Buy now at best price'
    };
}

export default async function ProductPage(props:{params: Promise<{ id: string }>}) {
    try{
        
    const { id } = await props.params;
    const res = await fetch(`https://tutorial-1234.netlify.app/.netlify/functions/api/products/get/${id}`,{cache:'no-store'});
    if(!res.ok) return null;

    const data = await res.json();
    const product = data.result;
    

  return (
        <main id="view-product">
            <div id="product-view-container">
                <div id="slider" className="slider-container">
                    <div id="slides">
                        <div className="slide">
                            <img src={product.image} alt=""></img>
                        </div>
                    </div>
                    <div id="slide-dots">
                        <span className="dot"></span>
                    </div>
                </div>
                <div id="detail">
                    <div className="detail-head">
                        <h2>{product.name}</h2>
                        <div className="imgs">
                            <LikeBtn product_id={product.id}/>
                            <ShareBtn/>
                        </div>
                    </div>
                    <h3 className="price"> ₹ {product.price} /-</h3>
                    {/* <div className="rating">
                        <img src="/images/star-pink.png" alt=""/>
                        <img src="/images/star-pink.png" alt=""/>
                        <img src="/images/star-pink.png" alt=""/>
                        <img src="/images/star-black.png" alt=""/>
                        <img src="/images/star-black.png" alt=""/>
                    </div> */}
                    <div className="product-desc">
                        {product.description}
                    </div>
                    <div id="table-data" className="detail-table">
                    </div>
                    <div id="description">
                        <p>{product.desc}</p>
                    </div>
                    <div className="action-btns">
                        <Link href={{pathname: '/checkout',
                                    query: {
                                    id: product.id,
                                    name: product.name,
                                    price: product.price,
                                    image: product.image,
                                    quantity: 1
                                    },}} className="primary-btn order-btn">Buy Now</Link>
                        <AddToCartBtn product_id={product.id}/>
                    </div>
                </div>
            </div>

            
        </main>
    );
    
    }catch(err){
        return (
            <main>
                <h1>Failed to load product</h1>
            </main>
        );
    }
}