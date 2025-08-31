'use client';
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { addMessage, login, popMessage } from "@/redux/UserSlice";
import { Footer } from "@/components/Footer";
import { Alert } from "@/components/Utilities";

export default function Home() {
    const {messages} = useSelector((state:any)=>state.user);
    const dispatch = useDispatch();

    useEffect(() => {
        const userData = localStorage.getItem("userData");
        if (userData && userData !== "undefined") {
        dispatch(login(JSON.parse(userData)));
        }
    }, []);

    setInterval(() => {
        if(messages.length){
            dispatch(popMessage());
        }
    }, 3000);
    
    return (
    <>
        <main>
            <div id="page-banner-container">
                <div className="banner">
                    <img src="/images/banner1.jpg" alt="" className="banner-img"></img>
                    <img src="/images/banner1.jpg" alt="" className="banner-img"></img>
                    <img src="/images/banner1.jpg" alt="" className="banner-img"></img>
                </div>
            </div>

            <div id="new-arrivals" className="container">
                <h2 className="center-text">New Arrivals</h2>
                <div className="items-list flex-item flex-start">
                    {/* {% for i in items %} */}
                    <a href="#" className="item">
                        <div className="item-img">
                            <img src="/images/formal-fashion.jpg" alt=""></img>
                        </div>
                        <div className="item-content">
                            <p className="item-name">
                                Item Name in short
                            </p>
                            <p className="item-price">
                                <strong>$674.69</strong>
                            </p>
                            <button className="btn-black">
                                <img src="/images/cart-light.png" className="tiny-img" alt=""></img>
                                <span>Add to cart</span>
                            </button>
                        </div>
                    </a>
                    {/* {% endfor %} */}
                </div>
            </div>

            <div id="featured-products-container">
                <h2 className="center-text">New in Categories</h2>
                <div id="featured-products" className="container">
                    <a href="/search?term=womens" className="featured-product-card">
                        <img src="/images/fashion-women.jpg" className="featured-product-img" alt=""></img>
                        <div className="featured-text">
                            <span>Womens</span>
                        </div>
                    </a>
                    <a href="/search?term=mens" className="featured-product-card">
                        <img src="/images/fashion-men.jpeg" className="featured-product-img" alt=""></img>
                        <div className="featured-text">
                            <span>Mens</span>
                        </div>
                    </a>
                    <a href="/search?term=kids" className="featured-product-card">
                        <img src="/images/fashion-kid.jpeg" className="featured-product-img" alt=""></img>
                        <div className="featured-text">
                            <span>Kids</span>
                        </div>
                    </a>
                </div>
            </div>

            {/* <div className="mid-page-banner">
                <div className="left-image">
                    <img src="images/.jpg" alt=""></img>
                </div>
                <div className="right-content">
                    <div className="fancy-head-title">
                        <span className='text-1'>LATEST</span>
                        <span className='text-2'>PRODUCTS</span>
                    </div>
                    <p>Get 50% off on all latest collections. <br/>Use code: <strong>GET50</strong></p>
                    <button className="btn-black btn-shop">Shop Now</button>
                </div>
            </div> */}
        </main>
        {messages?.length && <div id="alert-messages">
            {messages?.map((msgs:any,ind:number)=>{
                return(
                    <Alert message={{msg:msgs.msg,type:msgs.type,ind:ind+1}} key={ind}/>
                )
            })}
            <Alert message={{msg:"fdgdfgdf",type:'success',ind:2}}/>
        </div>}
        <Footer/>
      </>
    );
}
