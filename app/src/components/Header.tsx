import axios from "axios";
import { useContext, useState } from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/redux/UserSlice";
import { useRouter } from "next/navigation";
import { apiurl } from "./Utilities";

export const Header = ()=>{
    const [searchText,setSearchText] = useState('');
    const [showSearch,setShowSearch] = useState('none');
    const [menuOpen,setMenuopen] = useState('-70%');
    const router = useRouter();
    const dispatch = useDispatch();
    const {user} = useSelector((state:any)=>state.user);
  const [loading, setLoading] = useState(false);

    // cancel button
    const cancelBtn = ()=>{
        history.back();
    }

    // open  search bar
    const openSearch = ()=>{
        setShowSearch('block');
        closeMenu();
    }

    // close search bar
    const closeSearch = ()=>{
        setShowSearch('none');
    }
    // open menu 
    const openMenu = ()=>{
        setMenuopen('0');
        closeSearch();
    }
    //close menu
    const closeMenu = ()=>{
        setMenuopen('-70%');
    }
    // text suggest on input
    const suggestText = (e:any)=>{
        setSearchText(e.target.value);
    }

    const searchProduct = ()=>{
        closeSearch();
        router.push(`/search?term=${encodeURIComponent(searchText)}`)
    }


    return (
        <header>
            <div id="search-input" style={{display:showSearch}}>
                <form action="/product/" method="get">
                    <img src="/images/search.png" alt="" onClick={openSearch} className="icon-img search"></img>
                    <input type="text" id="header-input" onChange={suggestText} value={searchText} name="product" placeholder="Enter product name"></input>
                    <button type="button" onClick={()=>searchProduct()}>
                        <img src="/images/next.png" id="header-submit" className="icon-img" alt=""></img>
                    </button>
                    <img src="/images/close.png" alt="" onClick={closeSearch} className="icon-img search"></img>
                </form>
                <div id="suggestion">
                    <ul></ul>
                </div>
            </div>
            <div id="menu-drawer" style={{right:menuOpen}}>
                <ul id="menu-items">
                    <li className="close-item">
                        <button className="menu-close" onClick={closeMenu}>
                            <img src="/images/close.png" className="tiny-img" alt=""></img>
                        </button>
                    </li>
                    <li><Link href="/">Home</Link></li>
                    <li><Link href="/cart">Cart</Link></li>
                    <li><Link href="/profile">Profile</Link></li>
                    <li><Link href="/orders">Orders</Link></li>
                    <li onClick={()=>dispatch(logout())}>{user?<span>Logout</span>:<Link href="/profile">Login</Link>}</li>
                </ul>
            </div>
            <div id="header">
                <Link href="/" className="logo">
                    <img src="/images/logo.png" alt="revalyn"></img>
                </Link>
                <div id="mob-nav">
                    <ul>
                        <li><img src="/images/search.png" alt="" onClick={openSearch} className="icon-img search"></img></li>
                        <li><Link href="/profile"><img src="/images/user.png" alt="" className="icon-img"></img></Link></li>
                        <li><Link href="/cart"><img src="/images/cart-dark.png" alt="" className="icon-img"></img></Link></li>
                        <li><img src="/images/menu.png" alt="" onClick={openMenu} className="icon-img"></img></li>
                    </ul>
                </div>
            </div>
        </header>
    )
}