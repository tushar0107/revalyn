import { useContext, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { apiUrl, AppContext } from "../App";
import axios from "axios";
import { Link } from "react-router";



export const Orders = ()=>{
    const {user,token} =  useSelector((state)=>state.user);
    const {setLoading} = useContext(AppContext);
    const [orders,setOrders] = useState([]);

    useEffect(()=>{
        setLoading(true);
        if(user){
            axios.post(apiUrl+'/order-details/get',{user_id:user.id},{'headers':{"Authorization":token}}).then((res)=>{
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
                    orders.length ? orders.map((order,ind)=>{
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
                                    <span className="detail-value"><strong><strike>{order.total_amount}</strike></strong></span>
                                </p>
                                <p className="detail">
                                    <span className="detail">Amount Paid: </span>
                                    <span className="detail-value"><strong>{order.actual_amount}</strong></span>
                                </p>
                            </div>
                            <p>Products:</p>
                            {order.items.map((item,ind)=>{
                                return(
                                    <Link to={"/product/"+item.product_id} state={item} className="product-item" key={ind}>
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
                    }) : null
                }
            </div>
    </div>

    </>
    );
}