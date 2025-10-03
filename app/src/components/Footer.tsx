import Image from "next/image"



export const Footer = ()=>{
    return (
        <footer>
            <h2>SUBSCRIBE TO OUR LATEST COLLECTIONS</h2>
            <div id="signup-form">
                <input type="email" placeholder="Enter your email id"></input>
                <button type="submit">SUBMIT<img src="/images/next.png" className="icon-img" alt=""></img></button>
            </div>
            <div id="footer-content">
                <div className="logo content">
                    <h3>LOGO</h3>
                </div>
                <div className="footer-links content">
                    <ul>
                        <li>
                            <h3>Collections</h3>
                        </li>
                        <li><a href="#">Mens</a></li>
                        <li><a href="#">Womens</a></li>
                        <li><a href="#">Kids</a></li>
                        <li><a href="#">Party</a></li>
                        <li><a href="#">Winter</a></li>
                        <li><a href="#">Summer</a></li>
                    </ul>
                </div>
                <div className="contact content">
                    <ul>
                        <li>
                            <h3>Contact</h3>
                        </li>
                        <li><a href="#"><i className="fa-solid fa-envelope"></i><address>Address</address></a></li>
                        <li><a href="tel:7304431820"><i className="fa-solid fa-phone"></i> +91 7304431820</a></li>
                    </ul>

                </div>
            </div>

        </footer>
    )
}