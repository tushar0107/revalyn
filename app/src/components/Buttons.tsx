'use client';
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import React, { useContext, useEffect, useState } from "react";
import { apiurl } from "@/components/Utilities";
import { UserState } from "./types";
import { pushMessages } from "@/redux/UserSlice";
import Image from "next/image";

interface PropsTypes{
    product_id: number;
}

export const LikeBtn:React.FC<PropsTypes> = ({product_id})=>{
    const {user,token} = useSelector((state:UserState)=>state.user);
    const [liked,setLiked] = useState(false);
    const [loading, setLoading] = useState(true);
    console.log('in liked button',product_id);

    //Add to cart button
    function likeProduct(e:any){
        e.preventDefault();
        setLoading(true);
        if(liked){
            axios.post(apiurl+'/wishlist/remove',{user_id:user.id,product_id:product_id},{'headers':{"Authorization":token}}).then((res)=>{
                setLiked(false);
            }).catch(error=>{
                console.log(error);
            }).finally(()=>{
                setLoading(false);
            });
        }else{
            axios.post(apiurl+'/wishlist/add',{user_id:user.id,product_id:product_id},{'headers':{"Authorization":token}}).then((res)=>{
                setLiked(true);
            }).catch(error=>{
                console.log(error);
            }).finally(()=>{
                setLoading(false);
            });
        }
    }

    return (
        <a href="?" onClick={(e)=>{likeProduct(e)}}>
            {liked?<img src="/images/heart-like.png" alt=""></img>:<img src="/images/heart.png" alt=""></img>}
        </a>
    );
}

export const ShareBtn = ()=>{

    const sharePop = ()=>{}
    return(
        <div onClick={()=>sharePop()}>
            <img src="/images/share.png" alt=""></img>
        </div>
    )
}

export const AddToCartBtn:React.FC<PropsTypes> = ({product_id})=>{
    const {user,token,messages} = useSelector((state:UserState)=>state.user);
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const quantity = 1;

    useEffect(()=>{
        console.log(user,token,messages);
    },[]);

    //Add to cart button
    function addToCart(){
        setLoading(true);
        axios.post(apiurl+'/cart/add',{user_id:user.id,product_id:product_id,quantity:quantity},{'headers':{"Authorization":token}}).then((res)=>{
            console.log(res.data);
            dispatch(pushMessages({id:messages.length,type:'success',msg:res.data.message}));
        }).catch(error=>{
            console.log(error);
            dispatch(pushMessages({id:messages.length,type:'error',msg:error.res.data.message}));
        }).finally(()=>{
            setLoading(false);
        });
    }

    return (
        <button className="border-btn add-to-cart" onClick={()=>addToCart()} disabled={loading}>
            {loading? 
                <span>Loading</span>
            : <span>Add to Cart</span>}
        </button>
    );

}


export const SharePop = ()=>{

    return(
        <div id="share-pop">
            <div id="share-container">
                <div className="share-head"><h3>Share</h3> <button onClick={()=>{}}><img src="/images/close.png" className="tiny-img" alt=""></img></button></div>
                <div className="share-body">
                    <button onClick={()=>{}}><img src="/images/copy.png" alt=""></img></button>
                    <a href="https://wa.me/" target="_blank"><img src="/images/whatsapp.png" alt=""></img></a>
                    <a href="https://instagram" target="_blank"><img src="/images/instagram.png" alt=""></img></a>
                    <a href="http://www.facebook.com/sharer/sharer.php?u=" target="_blank"><img src="/images/facebook.png" alt=""></img></a>
                    <a href="https://wa.me/" target="_blank"><img src="/images/gmail.png" alt=""></img></a>
                </div>
            </div>
        </div>
    );
}