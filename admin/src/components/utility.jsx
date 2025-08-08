import axios from "axios";
import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiUrl, AppContext } from "../App";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../context/userSlice";


export const Header = ()=>{
    const [searchText,setSearchText] = useState('');
    const navigate = useNavigate();
    const {setLoading} = useContext(AppContext);
    const dispatch = useDispatch();
    const {isAuthenticated,token} = useSelector(state=>state.user);

    // cancel button
    const cancelBtn = ()=>{
        history.back();
    }

    // open  search bar
    const openSearch = ()=>{
        closeMenu();
        document.getElementById('search-input').style.top = "4rem";
        document.getElementById('search-input').style.display = "block";
    }

    // close search bar
    const closeSearch = ()=>{
        document.getElementById('search-input').style.top = "0";
        document.getElementById('search-input').style.display = "none";
        document.getElementById('suggestion').style.display = "none";
        document.getElementById('header-input').value ='';
    }
    // open menu 
    const openMenu = ()=>{
        closeSearch();
        document.getElementById('menu-drawer').style.right = "0";
    }
    //close menu
    const closeMenu = ()=>{
        document.getElementById('menu-drawer').style.right = "-70%";
    }
    // text suggest on input
    const suggestText = (e)=>{
        setSearchText(e.target.value);
    }

    const searchProduct = ()=>{
            setLoading(true);
        axios.post(apiUrl+'/products/search',{'text':searchText,'limit':10,'offset':0},{'headers':{"Authorization":token}}).then((res)=>{
            navigate('/search',{state:res.data.result});
            closeSearch();
        }).catch((error)=>{
            console.log(error);
        }).finally(()=>{
            setLoading(false);
        });
    }

    return (
        <header>
            <div id="search-input">
                <form action="/product/" method="get">
                    <img src="/images/search.png" alt="" onClick={openSearch} className="icon-img search"></img>
                    <input type="text" id="header-input" onChange={suggestText} value={searchText} name="product" placeholder="Enter product name"></input>
                    <button type="button" onClick={searchProduct}><img src="/images/next.png" id="header-submit" className="icon-img" alt=""></img></button>
                    <img src="/images/close.png" alt="" onClick={closeSearch} className="icon-img search"></img>
                </form>
                <div id="suggestion">
                    <ul></ul>
                </div>
            </div>
            <div id="menu-drawer">
                <ul id="menu-items">
                    <li className="close-item">
                        <a href={null} className="menu-close" onClick={closeMenu}>
                            <img src="/images/close.png" className="tiny-img" alt=""></img>
                        </a>
                    </li>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/cart">Cart</Link></li>
                    <li><Link to="/profile">Profile</Link></li>
                    <li><Link to="/orders">Orders</Link></li>
                    <li onClick={()=>dispatch(logout())}>{isAuthenticated?<a href={null}>Logout</a>:<Link to="/profile">Login</Link>}</li>
                </ul>
            </div>
            <div id="header">
                <h3>
                    <a href="/" className="logo">logo</a>
                </h3>
                <div id="mob-nav">
                    <ul>
                        <li><img src="/images/logout.png" alt="" onClick={()=>dispatch(logout())} className="icon-img"></img></li>
                    </ul>
                </div>
            </div>
        </header>
    )
}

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


export const alert = ()=>{
    return (
        <div id="messages">
        {
          messages?.map((msg,ind)=>{
            return(
              <div className={"message "+msg.type} key={ind}>
                <span>{msg.message}</span>
              </div>
            )
          })
        }
        </div>
      );
}