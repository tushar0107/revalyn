'use client';
import { useDispatch, useSelector } from "react-redux";
import { FormEventHandler, useEffect, useState } from "react";
import { addToCart, pushMessages } from "@/redux/UserSlice";
import "./home.css";
import axios from "axios";
// import { apiurl } from "@/components/Utilities";

const apiurl = 'https://tutorial-1234.netlify.app/.netlify/functions/api'

export default function Home() {
    
    const dispatch = useDispatch();
    const {cart,messages} = useSelector((state:any)=>state.user);
    const [latest,setLatest] = useState([]);
    const [categories,setCategories] = useState([]);
    const [email,setEmail] = useState('');
    
    useEffect(()=>{
        axios.get(apiurl+'/storefront-content').then((res)=>{
            setLatest(res.data.result.products || []);
            setCategories(res.data.result.categories || []);
        }).catch((err)=>{
            console.log(err);
        });
    },[]);

    function insertToCart(id:number) {
        dispatch(addToCart({cart_id:id}));
        dispatch(pushMessages({id:messages.length,type:'success',msg:'Product has been added to your cart.'}));
    }

    const handleSubscription = (e:any)=>{
        e.preventDefault();
        const formData = new FormData(e.target);
        axios.post(apiurl+'/subscribe',{email:formData.get('email')}).then((res)=>{
            if(res.data.status==true){
                dispatch(pushMessages({id:messages.length,type:'success',msg:res.data.message}));
            }else{
                dispatch(pushMessages({id:messages.length,type:'error',msg:res.data.message}));
            }
        }).catch((err)=>{
            console.log(err);
        });
    }

    return (
    <>
            <section className="hero" id="home">
                <div className="hero-content">
                    <h1>Timeless Elegance</h1>
                    <p className="hero-subtitle">Discover our curated collection of premium fashion</p>
                    <a href="#collections" className="cta-button">Explore Collection</a>
                </div>
            </section>

            <div className="collection-banner">
                Free Shipping on Orders Over 4000 • New Arrivals Weekly • Sustainable Fashion
            </div>

            <section className="new-arrivals" id="collections">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">New Arrivals</h2>
                        <p className="section-subtitle">Carefully selected pieces for the modern wardrobe</p>
                    </div>
                    <div className="products-grid">
                        {latest.length ? latest.map((product:any,ind:number)=>{
                            return(
                                <div className="product-card" key={ind}>
                                    <div className="product-image">
                                        <img src={product.image} alt={product.name}></img>
                                        <div className="product-badge">New</div>
                                        <button className="wishlist-btn">♡</button>
                                    </div>
                                    <div className="product-info">
                                        <h3 className="product-title">{product.name}...</h3>
                                        <div className="product-price">
                                            <span className="current-price">₹ {product.price}</span>
                                        </div>
                                        <button className="add-to-cart" onClick={()=>insertToCart(product.id)} >Add to Cart</button>
                                    </div>
                                </div>
                            )
                        }):null}

                    </div>
                </div>
            </section>

            <section className="new-arrivals" id="collections">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Categories</h2>
                        <p className="section-subtitle">Some of those Filtered for You</p>
                    </div>
                    <div className="categories">
                        {categories.map((cat:any,ind)=>{
                            return(<a href={`/search?category=${cat.id}`} className="item" key={ind}>{cat.name}</a>)})}
                    </div>
                </div>
            </section>

            <section className="featured-collection">
                <div className="container">
                    <div className="collection-grid">
                        <div className="collection-content">
                            <h2>Spring Collection</h2>
                            <p>Embrace the season with our carefully curated spring collection. Featuring flowing silhouettes, soft textures, and timeless pieces that transition effortlessly from day to night.</p>
                            <a href="#collections" className="cta-button">Shop Collection</a>
                        </div>
                        <div className="collection-image">
                            <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&h=500&fit=crop" alt="Spring Collection"></img>
                        </div>
                    </div>
                </div>
            </section>


            <section className="newsletter">
                <div className="container">
                    <h2>Stay Connected</h2>
                    <p>Be the first to know about new collections and exclusive offers</p>
                    <form onSubmit={(e:any)=>handleSubscription(e)} className="newsletter-form">
                        <input type="email" name="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Enter your email" required></input>
                        <button type="submit">Subscribe</button>
                    </form>
                </div>
            </section>

            <footer className="footer">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-section">
                            <h3>Customer Care</h3>
                            <a href="#">Contact Us</a>
                            <span className="mx-1">|</span>
                            <a href="#">Size Guide</a>
                            <span className="mx-1">|</span>
                            <a href="#">Shipping & Returns</a>
                            <span className="mx-1">|</span>
                            <a href="#">Care Instructions</a>
                        </div>
                        <div className="footer-section">
                            <h3>Company</h3>
                            <a href="#">About Us</a>
                            <span className="mx-1">|</span>
                            <a href="#">Careers</a>
                            <span className="mx-1">|</span>
                            <a href="#">Sustainability</a>
                            <span className="mx-1">|</span>
                            <a href="#">Press</a>
                        </div>
                        <div className="footer-section">
                            <h3>Connect</h3>
                            <a href="#">Instagram</a>
                            <span className="mx-1">|</span>
                            <a href="#">Pinterest</a>
                            <span className="mx-1">|</span>
                            <a href="#">Newsletter</a>
                            <span className="mx-1">|</span>
                            <a href="#">Blog</a>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>&copy; 2024 REVALYN Fashion. All rights reserved.</p>
                    </div>
                </div>
            </footer>
      </>
    );
}
