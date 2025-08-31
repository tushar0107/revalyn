'use client';
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { addToCart, login } from "@/redux/UserSlice";
import { Footer } from "@/components/Footer";
import "./home.css";

export default function Home() {
    
  const dispatch = useDispatch();
  const {cart} = useSelector((state:any)=>state.user);

  useEffect(() => {
    const userData = localStorage.getItem("userData");
    if (userData && userData !== "undefined") {
      dispatch(login(JSON.parse(userData)));
    }
  }, []);

    function insertToCart(productName:string, price:number) {
        dispatch(addToCart({cart_id:price}));
        // Subtle notification
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: white;
            color: #1a1a1a;
            padding: 15px 25px;
            border: 1px solid #ddd;
            z-index: 10000;
            animation: slideIn 0.3s ease-out;
            box-shadow: 0 5px 20px rgba(0,0,0,0.1);
            font-size: 14px;
        `;
        notification.innerHTML = `${productName} added to cart`;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-in forwards';
            setTimeout(() => notification.remove(), 300);
        }, 2500);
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
                        <div className="product-card" onClick={()=>insertToCart('Nike Shoes', 189)}>
                            <div className="product-image">
                                <img src="Nike Shoes.jpg" alt="Nike Shoes"></img>
                                <div className="product-badge">New</div>
                                <button className="wishlist-btn">♡</button>
                            </div>
                            <div className="product-info">
                                <div className="product-brand">Nike</div>
                                <h3 className="product-title">Nike Fit Shoes</h3>
                                <div className="product-price">
                                    <span className="current-price">3200</span>
                                </div>
                                <button className="add-to-cart">Add to Cart</button>
                            </div>
                        </div>

                        <div className="product-card" onClick={()=>insertToCart('Wool Coat', 349)}>
                            <div className="product-image">
                                <img src="smartwatch white color.jpg" alt="Wool Coat"></img>
                                <div className="product-badge">New</div>
                                <button className="wishlist-btn">♡</button>
                            </div>
                            <div className="product-info">
                                <div className="product-brand">Minimalist</div>
                                <h3 className="product-title"></h3>
                                <div className="product-price">
                                    <span className="current-price">$349</span>
                                </div>
                                <button className="add-to-cart">Add to Cart</button>
                            </div>
                        </div>

                        <div className="product-card" onClick={()=>insertToCart('Leather Handbag', 279)}>
                            <div className="product-image">
                                <img src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=400&fit=crop" alt="Leather Handbag"></img>
                                <div className="product-badge">Trending</div>
                                <button className="wishlist-btn">♡</button>
                            </div>
                            <div className="product-info">
                                <div className="product-brand">Craft</div>
                                <h3 className="product-title">Italian Leather Handbag</h3>
                                <div className="product-price">
                                    <span className="current-price">$279</span>
                                </div>
                                <button className="add-to-cart">Add to Cart</button>
                            </div>
                        </div>

                        <div className="product-card" onClick={()=>insertToCart('Cashmere Sweater', 229)}>
                            <div className="product-image">
                                <img src="https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=300&h=400&fit=crop" alt="Cashmere Sweater"></img>
                                <div className="product-badge">New</div>
                                <button className="wishlist-btn">♡</button>
                            </div>
                            <div className="product-info">
                                <div className="product-brand">Luxe</div>
                                <h3 className="product-title">Pure Cashmere Sweater</h3>
                                <div className="product-price">
                                    <span className="current-price">$229</span>
                                </div>
                                <button className="add-to-cart">Add to Cart</button>
                            </div>
                        </div>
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

            <section className="sale-section" id="sale">
                <div className="container">
                    <div className="sale-content">
                        <h2>Limited Time Sale</h2>
                        <p className="sale-subtitle">Selected pieces up to 40% off</p>
                        <div className="sale-timer">
                            <div className="timer-unit">
                                <div className="timer-value" id="hours">23</div>
                                <div className="timer-label">Hours</div>
                            </div>
                            <div className="timer-unit">
                                <div className="timer-value" id="minutes">45</div>
                                <div className="timer-label">Minutes</div>
                            </div>
                            <div className="timer-unit">
                                <div className="timer-value" id="seconds">30</div>
                                <div className="timer-label">Seconds</div>
                            </div>
                        </div>
                        <div className="sale-products">
                            <div className="sale-product" onClick={()=>insertToCart('Designer Dress', 159)}>
                                <img src="https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=250&h=200&fit=crop" alt="Designer Dress"></img>
                                <h4>Designer Midi Dress</h4>
                                <div className="sale-price">$159 <span style={{textDecoration: 'lineThrough', opacity: 0.6}}>$265</span></div>
                            </div>
                            <div className="sale-product" onClick={()=>insertToCart('Silk Scarf', 49)}>
                                <img src="https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=250&h=200&fit=crop" alt="Silk Scarf"></img>
                                <h4>Pure Silk Scarf</h4>
                                <div className="sale-price">$49 <span style={{textDecoration: 'lineThrough', opacity: 0.6}}>$79</span></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="newsletter">
                <div className="container">
                    <h2>Stay Connected</h2>
                    <p>Be the first to know about new collections and exclusive offers</p>
                    <form className="newsletter-form">
                        <input type="email" placeholder="Enter your email"></input>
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
