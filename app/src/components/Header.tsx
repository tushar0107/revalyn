import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Message, UserState } from "./types";
import { login, popMessages, pushMessages, updateCart } from "@/redux/UserSlice";
import Link from "next/link";

const apiurl = 'https://tutorial-1234.netlify.app/.netlify/functions/api';

export const Header = ()=>{
    const [searchText,setSearchText] = useState('');
    const [showSearch,setShowSearch] = useState('pop-out');
    const searchEle = useRef(null);
    const dispatch = useDispatch();
    const {user,cart,messages} = useSelector((state:UserState)=>state.user);
    const [loading, setLoading] = useState(false);



    useEffect(() => {
        let remover: any = null;

        if (messages.length) {
            remover = setTimeout(() => {
                dispatch(popMessages());
            }, 2000);
        }

        return () => {
            clearTimeout(remover);
        }
    }, [messages.length]);
    

    function opensearch(e:any){
        const searchForm:any = searchEle?.current;
        const hidden = searchForm?.getAttribute('data-hidden');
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
        const searchForm:any = searchEle?.current;
        if(e.target.tagName=="INPUT" || e.target.tagName=="FORM"){
            e.preventDefault();
        }else{
            searchForm?.setAttribute('data-hidden','true');
            searchForm?.classList.add('pop-out');
            searchForm?.classList.remove('pop-in');
        }
    }



    return (
        <>
            <header className="header" id="header">
                <div className="nav-container">
                    <Link href="/" className="logo">REVALYN</Link>
                    <nav>
                        <ul className="nav-menu">
                            <li><Link href="/">Home</Link></li>
                            <li><Link href="/">Collections</Link></li>
                            <li><Link href="/">Women</Link></li>
                            <li><Link href="/">Men</Link></li>
                            <li><Link href="/">Sale</Link></li>
                        </ul>
                    </nav>
                    <div className="nav-actions">
                        <button className="search-icon" onClick={(e)=>opensearch(e)}>
                            <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <circle cx="11" cy="11" r="8"/>
                                <path d="m21 21-4.35-4.35"/>
                            </svg>
                        </button>
                        <Link href="/cart" className="cart-icon">
                            <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path d="M6 6 A 4 4 0 0 1 18 6"/>
                                <path d="M3 6 h18 l-2 13 H5 z"/>
                            </svg>
                            <div className="cart-count" id="cartCount">{cart.length}</div>
                        </Link>
                        <Link href="/profile" className="user-icon">
                            <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <circle cx="12" cy="6" r="5"/>
                                <path d="M2 20 A 11 11 0 0 1 22 20"/>
                            </svg>
                        </Link>
                    </div>
                </div>
            </header>
            <div id="search-form" className={"search-form "+showSearch} ref={searchEle} onClick={(e)=>closesearch(e)} data-hidden="true">
                <form action="/search">
                    <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <circle cx="11" cy="11" r="8"/>
                        <path d="m21 21-4.35-4.35"/>
                    </svg>
                    <input type="search" name="term"></input>
                    <button type="submit" className="arrow-icon">
                        <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path d="M6 12 L22 12 M16 7 L22 12 M16 17 L22 12"/>
                        </svg>
                    </button>
                    <button type="button" className="arrow-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" role="img" aria-label="Close" xmlns="http://www.w3.org/2000/svg" focusable="false">
							<title>Close</title>
							<path d="M6 6 L18 18 M6 18 L18 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
						</svg>
                    </button>
                </form>
            </div>
            {messages.length ?
            <div className="alert-messages-container">
                {messages.map((msg:Message,ind:number)=>{
                    return (
                        <div className={`message ${msg.type}`} key={ind}>
                            <p>{msg.type}</p>
                            <span>{msg.msg + " " + msg.id}</span>
                        </div>
                    )
                })}
            </div>
            : null}
        </>
    )
}