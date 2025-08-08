import { useEffect } from "react";
import { Link, useLocation } from "react-router";
import { AddToCartBtn, LikeBtn, ShareBtn } from "../components/Buttons";


export const Product = ()=>{
    const location = useLocation();
    const product = location.state;

    useEffect(()=>{
        console.log(location.state);
    },[]);

// show product description
function showDesc(){
    document.getElementById('descShowBtn').style.display = 'none';
    document.getElementById('descHideBtn').style.display = 'block';
    const descPara = document.getElementById('description').style.height = '100%';
}
// Hide product description
function hideDesc(){
    document.getElementById('descShowBtn').style.display = 'inline';
    document.getElementById('descHideBtn').style.display = 'none';
    const descPara = document.getElementById('description').style.height = '8rem';
}




    return (
        <main id="view-product">
            <div id="share-pop">
                <div id="share-container">
                    <div className="share-head"><h3>Share</h3> <a href={null} onClick={()=>{}}><img src="/images/close.png" className="tiny-img" alt=""></img></a></div>
                    <div className="share-body">
                        <a href={null} onClick={()=>{}}><img src="/images/copy.png" alt=""></img></a>
                        <a href="https://wa.me/" target="_blank"><img src="/images/whatsapp.png" alt=""></img></a>
                        <a href="https://instagram" target="_blank"><img src="/images/instagram.png" alt=""></img></a>
                        <a href="http://www.facebook.com/sharer/sharer.php?u=" target="_blank"><img src="/images/facebook.png" alt=""></img></a>
                        <a href="https://wa.me/" target="_blank"><img src="/images/gmail.png" alt=""></img></a>
                    </div>
                </div>
            </div>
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
                            <LikeBtn product={product}/>
                            <ShareBtn/>
                        </div>
                    </div>
                    <div className="rating">
                        <img src="/images/star-pink.png" alt=""/>
                        <img src="/images/star-pink.png" alt=""/>
                        <img src="/images/star-pink.png" alt=""/>
                        <img src="/images/star-black.png" alt=""/>
                        <img src="/images/star-black.png" alt=""/>
                    </div>
                    <div className="product-desc">
                        {product.description}
                    </div>
                    <div id="table-data" className="detail-table">
                    </div>
                    <div className="more-btn" onClick={(e)=>{}} data-collapsed="true">more</div>
                    <div id="description">
                        <p>{product.desc}</p>
                    </div>
                    <a href={null} className="more-btn" onClick={(e)=>{}} data-collapsed="true">more</a>
                    <div className="action-btns">
                        <Link to={"/checkout"} state={[{...product,quantity:1}]} className="primary-btn order-btn">{product.price} /-</Link>
                        <AddToCartBtn product={product}/>
                    </div>
                </div>
            </div>

            
        </main>
    );
}