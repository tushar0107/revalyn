'use client';

import { apiurl } from "@/components/Utilities";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";




export default function Orders(){
    const {user,token} =  useSelector((state:any)=>state.user);
    const [loading, setLoading] = useState(false);
    const [orders,setOrders] = useState([]);

    useEffect(()=>{
        setLoading(true);
        if(user){
            axios.post(apiurl+'/order-details/get',{user_id:user.id},{'headers':{"Authorization":token}}).then((res)=>{
                setOrders(res.data.result);
            }).catch(error=>{
                console.log(error);
            }).finally(()=>{
                setLoading(false);
            });
        }
    },[]);

    return (
        <>
        <div id="cart">
            <div id="orders-list">
                {
                    orders.length ? orders.map((order:any,ind:any)=>{
                        return(
                        <div className="order-items" key={ind}>
                            <div className="order-details">
                                <p className="detail">
                                    <span className="detail">Status: </span>
                                    <span className="detail-value"><strong>{order.status}</strong></span>
                                </p>
                                <p className="detail">
                                    <span className="detail">Date: </span>
                                    <span className="detail-value"><strong>{new Date(order.order_date).toUTCString().slice(0,-4)}</strong></span>
                                </p>
                                <p className="detail">
                                    <span className="detail">Voucher: </span>
                                    <span className="detail-value"><strong>{order.voucher_code}</strong></span>
                                </p>
                                <p className="detail">
                                    <span className="detail">Total: </span>
                                    <span className="detail-value"><strong>{order.total_amount}</strong></span>
                                </p>
                                <p className="detail">
                                    <span className="detail">Amount Paid: </span>
                                    <span className="detail-value"><strong>{order.actual_amount}</strong></span>
                                </p>
                            </div>
                            <p>Products:</p>
                            {order.items.map((item:any,ind:any)=>{
                                return(
                                    <Link href={{ pathname: `/product/${item.id}`, query: { fromSearch: 'true' } }} className="product-item" key={ind}>
                                        <img src={item.image} alt="" className="product-img"></img>
                                        <div className="cart-details">
                                            <p className="product-name">{item?.name?.slice(0,70)}</p>
                                            <div className="modify-action-btns">
                                                <p className="product-price"> {item.quantity} X <strong>{item.price}</strong>/-</p>
                                            </div>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>);
                    }) : <p className="text-center">No Orders</p>
                }
            </div>
    </div>

    </>
    );
}