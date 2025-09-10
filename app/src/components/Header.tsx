import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Message, UserState } from "./types";
import { login, popMessages, pushMessages, updateCart } from "@/redux/UserSlice";

const apiurl = 'https://tutorial-1234.netlify.app/.netlify/functions/api';

export const Header = ()=>{
    const [searchText,setSearchText] = useState('');
    const [showSearch,setShowSearch] = useState('pop-out');
    const searchEle = useRef(null);
    const dispatch = useDispatch();
    const {user,cart,messages} = useSelector((state:UserState)=>state.user);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const userData = localStorage.getItem("userData");
        if (userData && userData !== "undefined") {
            dispatch(login(JSON.parse(userData)));
        }
    }, []);

    useEffect(()=>{
        console.log(user);
        if(user){
            axios.get(apiurl+`/cart/get/${user.id}`).then((res)=>{
                dispatch(updateCart(res.data.result || []));
            }).catch((err)=>{
                dispatch(pushMessages({id:messages.length,type:'error',msg:'Error occured in fetching cart'}));
            });
        }
    },[user]);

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
        const searchForm:any = searchEle?.current;
        if(e.target.tagName=="INPUT" || e.target.tagName=="FORM"){
            e.preventDefault();
        }else{
            searchForm?.setAttribute('data-hidden','true');
            searchForm?.classList.add('pop-out');
            searchForm?.classList.remove('pop-in');
        }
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
        <>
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
                        <a href="/cart" className="cart-icon">
                            <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path d="M6 6 A 4 4 0 0 1 18 6"/>
                                <path d="M3 6 h18 l-2 13 H5 z"/>
                            </svg>
                            <div className="cart-count" id="cartCount">{cart.length}</div>
                        </a>
                        <a href="/profile" className="user-icon">
                            <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <circle cx="12" cy="6" r="5"/>
                                <path d="M2 20 A 11 11 0 0 1 22 20"/>
                            </svg>
                        </a>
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