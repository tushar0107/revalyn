import { useEffect } from "react";
import { Link, useLocation } from "react-router";



export const AdminOrder = ()=>{
    const location = useLocation();
    const order = location.state;

    useEffect(()=>{
        console.log(location.state);
    },[]);

    return(
        <div className="order-container">
            <h1>Order : {order.status}</h1>
            <strong>Order Details:</strong>
            <div className="order-details">
                <p className="flex-between">
                    <span>Order Amount:</span><span><strong>{order.total_amount}</strong></span>
                </p>
                <p className="flex-between">
                    <span>Order Date:</span><span><strong>{new Date(order.order_date).toUTCString()}</strong></span>
                </p>
                <p className="flex-between">
                    <span>Delivery Address:</span><span><strong>{order.shipping_address}</strong></span>
                </p>
                <p className="flex-between">
                    <span>Voucher Code:</span><span><strong>{order.voucher_code || "------"}</strong></span>
                </p>
            </div>
                <p><strong>Products:</strong></p>
            <div className="order-items">
                {order.items.map((item,ind)=>{
                    return(
                        <Link to={"/admin/product/"+item.product_id} state={item} className="product-item" key={ind}>
                            <img src={item.image} alt="" className="product-img"></img>
                            <div className="cart-details">
                                <p className="product-name">{item?.name?.slice(0,70)}</p>
                                <div className="modify-action-btns">
                                    <p className="product-price"> {item.qty} X <strong>{item.price}</strong>/-</p>
                                </div>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}