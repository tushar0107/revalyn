import { useContext, useEffect, useState } from "react";
import { useSelector } from "react-redux"
import { apiUrl, AppContext } from "../App";
import { Link, useLocation } from "react-router";
import axios from "axios";


export const Checkout = ()=>{
    const {user,token} = useSelector((state)=>state.user);
    const {setLoading} = useContext(AppContext);
    const [voucher,setVoucher] = useState('');
    const [address,setAddress] = useState(user.address);
    const [addressSelected,setAddressSelected] = useState(true);
    const [discount,setDiscount] = useState(0);
    const location = useLocation();

    const [order,setOrder] = useState([...location.state]);

    useEffect(()=>{
        console.log(order);
    },[]);

    const updateQuantity = (e,ind,action)=>{
        e.preventDefault();
        let arr = [...order];
        let qty = arr[ind].quantity;
        let price = arr[ind].price/qty;
        if(action === 'sub'){
            qty = Math.max(qty - 1,1);
        }else if(action === 'add'){
            qty = qty + 1;
        }
        arr[ind].price = price * qty;
        arr[ind]["quantity"] = qty;
        setOrder([...arr]);
    }

    const delectProduct = async(e,id)=>{
        e.preventDefault();
        console.log(order.filter((ele,ind)=>ind!=id));
        setOrder((order)=>order.filter((ele,ind)=>ind!=id));
    }

    const updateAddress = (e)=>{
        setAddressSelected(!addressSelected);
        if(e.target.checked==false){
            setAddress('');
        }else{
            setAddress(user.address);
        }
    }

    const checkout = ()=>{
        setLoading(true);
        axios.post(apiUrl+'/orders/create',{user_id:user.id,products:order,voucher_code:voucher,shipping_address:address,disount_percent:discount},{'headers':{"Authorization":token}}).then((res)=>{
            setLiked(false);
        }).catch(error=>{
            console.log(error);
        }).finally(()=>{
            setLoading(false);
        });
    }
    
    return (
        <>
        <div id="cart">
            <h3 className="heading">Checkout</h3>
            <div id="order-form">
                {
                    order.length && order.map((product,ind)=>{
                        return(
                        <div className="cart-product" key={ind}>
                            <img src={product.image} alt="" className="product-img"></img>
                            <div className="cart-details">
                                <p className="product-name">{product.name.slice(0,70)}</p>
                                <div className="modify-action-btns">
                                    <p className="product-price">{product.price}/-</p>
                                    <div className="modify-quantity"> 
                                        <button type="button" id={`sub-${product.id}`} className="primary-btn btn" onClick={(e)=>updateQuantity(e,ind,'sub')}>-</button>
                                        <p className="quantity">{product.quantity}</p>
                                        <button type="button" id="add-{{product.id}}" className="primary-btn btn" onClick={(e)=>updateQuantity(e,ind,'add')}>+</button>
                                        <button className="delete-btn" onClick={(e)=>delectProduct(e,ind)}><img src="/images/trash.png" alt="" className="icon-img delete"></img></button>
                                    </div>
                                </div>
                            </div>
                        </div>);
                    })
                }
                <label htmlFor="setaddress" className="use-margin">
                    <input type="checkbox" name="setaddress" id="setaddress" checked={addressSelected} onChange={(e)=>{updateAddress(e)}}></input>
                    <span>Use default address</span>
                </label>
                <div className="address-change">
                    <textarea name="user-address" rows={4} className="user-address" onChange={(e)=>{setAddress(e.target.value)}} value={address}></textarea>
                </div>
                <div className="voucher-input use-margin">
                    <input type="text" name="voucher" value={voucher} onChange={(e)=>setVoucher(e.target.value.toUpperCase())} placeholder="Enter Voucher code"></input>
                    <button className="btn primary-btn">Apply</button>
                </div>
            </div>
            
            <div id="checkout">
                <div id="checkout-actions">
                    <button className="border-btn" onClick={()=>history.back()}>Cancel</button>
                    <button id="checkout-btn" className="btn primary-btn" onClick={checkout}>Confirm Order</button>
                </div>
            </div>

    </div>

    <div id="confirm-modal" className="">
        <div id="modal-message">
            <h2>Proceed to create order?</h2>
        </div>
        <div id="modal-cnf-btn">
            <button id="cancel-modal" className="cancel-btn btn">Cancel</button>
            <button id="confirm-btn" className="btn btn-blue" onClick={()=>submitConfirmation(user.id)}>Confirm</button>
        </div>
    </div>
    </>
    );
}