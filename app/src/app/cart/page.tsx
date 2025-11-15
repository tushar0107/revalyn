'use client';
import { UserState } from "@/components/types";
import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import './page.css';
import { pushMessages, updateCart } from "@/redux/UserSlice";
import { apiurl } from "@/components/Utilities";
import Link from "next/link";
import Loading from "./loading";
import { Checkout } from "@/components/Checkout";
import { CheckoutProducts } from "@/components/CheckoutProducts";


export default function Cart(){
    const {user,messages} = useSelector((state:UserState)=>state.user);
    const dispatch = useDispatch();
    const [loading,setLoading] = useState(false);
    const [couponCode,setcouponCode] = useState('');
    const [products,setProducts] = useState([]);
    const [discountPercent,setDiscountPercent] = useState(0);
    const [checkoutModal,setCheckoutModal] = useState(false);
    const [orderData,setOrderData] = useState<any>(null);



    useEffect(()=>{
        if(user){
            axios.get(apiurl+`/cart/get/${user.id}`).then((res)=>{
                setProducts(res.data.result || []);
                dispatch(updateCart(res.data.result));
            }).catch((err)=>{
                dispatch(pushMessages({id:messages.length,type:'error',msg:'Error occured in fetching cart'}));
            });
        }
    },[user]);

    return (
        <>
            <div id="cartPage" className="page active">
                <div className="page-container">
                    <div className="container">
                        <div className="page-header">
                            <h1 className="page-title">Shopping Cart</h1>
                            <p className="page-subtitle">Review your selected items</p>
                        </div>
                        <div className="order-form">
                            {products.length > 0 ? 
                                <CheckoutProducts productsFromProps={products}/>
                            :
                                <div id="emptyCart" className="empty-cart">
                                    <div className="empty-cart-icon">🛍️</div>
                                    <h3>Your cart is empty</h3>
                                    <p>Add some beautiful items to get started</p>
                                    <Link href="/" className="btn-primary" style={{maxWidth: '300px', margin: '30px auto'}}>Start Shopping</Link>
                                </div>}
                        </div>
                </div>
                </div>
				{loading?<Loading/>:null}
            </div>
        </>
    );
}