import axios from "axios";
import { useContext, useState } from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/redux/UserSlice";
import { useRouter } from "next/navigation";
import { apiurl } from "./Utilities";

export const Header = ()=>{
    const [searchText,setSearchText] = useState('');
    const [showSearch,setShowSearch] = useState('pop-out');
    const [menuOpen,setMenuopen] = useState('-70%');
    const router = useRouter();
    const dispatch = useDispatch();
    const {user,cart} = useSelector((state:any)=>state.user);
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

    const searchForm = document.getElementById('search-form');
    function opensearch(e:any){
        let hidden = searchForm?.getAttribute('data-hidden');
        if(hidden=='true'){
            searchForm?.setAttribute('data-hidden','false');
            searchForm?.classList.add('pop-in');
            searchForm?.classList.remove('pop-out');
        }else{
            searchForm?.setAttribute('data-hidden','true');
            searchForm?.classList.add('pop-out');
            searchForm?.classList.remove('pop-in');
        }
    }

    function closesearch(e:any){
        if(e.target.tagName=="INPUT" || e.target.tagName=="FORM"){
            e.preventDefault();
        }else{
            searchForm?.setAttribute('data-hidden','true');
            searchForm?.classList.add('pop-out');
            searchForm?.classList.remove('pop-in');
        }
    }


    return (
        <header>
            <header className="header" id="header">
                <div className="nav-container">
                    <a href="#" className="logo">REVALYN</a>
                    <nav>
                        <ul className="nav-menu">
                            <li><a href="#home">Home</a></li>
                            <li><a href="#collections">Collections</a></li>
                            <li><a href="#women">Women</a></li>
                            <li><a href="#men">Men</a></li>
                            <li><a href="#sale">Sale</a></li>
                        </ul>
                    </nav>
                    <div className="nav-actions">
                        <button className="search-icon" onClick={(e)=>opensearch(e)}>
                            <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <circle cx="11" cy="11" r="8"/>
                                <path d="m21 21-4.35-4.35"/>
                            </svg>
                        </button>
                        <a href="cart_checkout_pages.html" className="cart-icon">
                            <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path d="M6 6 A 4 4 0 0 1 18 6"/>
                                <path d="M3 6 h18 l-2 13 H5 z"/>
                            </svg>
                            <div className="cart-count" id="cartCount">{cart.length}</div>
                        </a>
                        <a href="fashion_profile_page.html" className="user-icon">
                            <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <circle cx="12" cy="6" r="5"/>
                                <path d="M2 20 A 11 11 0 0 1 22 20"/>
                            </svg>
                        </a>
                    </div>
                </div>
            </header>
            <div id="search-form" className={"search-form "+showSearch} onClick={(e)=>closesearch(e)}>
                <form action="/search">
                    <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <circle cx="11" cy="11" r="8"/>
                        <path d="m21 21-4.35-4.35"/>
                    </svg>
                    <input type="search" name="term" onChange={(e)=>setSearchText(e.target.value)}></input>
                    <button type="submit" className="arrow-icon">
                        <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path d="M6 12 L22 12 M16 7 L22 12 M16 17 L22 12"/>
                        </svg>
                    </button>
                </form>
            </div>
        </header>
    )
}