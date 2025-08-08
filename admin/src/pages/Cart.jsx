import axios from "axios";
import { useContext, useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { apiUrl, AppContext } from "../App";
import { Link } from "react-router";



export const Cart = ()=>{
    const {user} = useSelector(state=>state.user);
    const {loading,setLoading,message,setMessage} = useContext(AppContext);

    const [products,setProducts] = useState([]);


    useEffect(()=>{
        if(user){
            setLoading(true);
            axios.post(apiUrl+'/cart/get/'+user.id,{},{'headers':{"Authorization":user.token}}).then((res)=>{
                setProducts(res.data.result);
            }).catch((error)=>{
                console.log(error.response);
            }).finally(()=>{
                setLoading(false);
            });
        }
    },[user]);

    const submitConfirmation = ()=>{}
    const delectProduct = async(e,id)=>{
        e.preventDefault();
        setLoading(true);
        axios.post(apiUrl+"/cart/delete/"+id,{},{'headers':{"Authorization":user.token}}).then((res)=>{
            console.log(res.data);
        }).catch((error)=>{
            console.log(error.response);
        }).finally(()=>{
            setLoading(false);
        });
    }

    const updateQuantity = (e,ind,cart_id,action)=>{
        e.preventDefault();
        setLoading(true);
        let arr = [...products];
        let qty = arr[ind].quantity;
        let price = arr[ind].price/qty;
        if(action === 'sub'){
            qty = Math.max(qty - 1,1);
        }else if(action === 'add'){
            qty = qty + 1;
        }
        arr[ind].price = price * qty;
        arr[ind].quantity = qty;
        axios.post(apiUrl+"/cart/update",{quantity:qty,cart_id:cart_id},{'headers':{"Authorization":user.token}}).then((res)=>{
            console.log(res.data);
            setProducts([...arr]);
        }).catch((error)=>{
            console.log(error.response);
        }).finally(()=>{
            setLoading(false);
        });
    }

    useEffect(()=>{

    },[]);


    return (
        <>
        <div id="cart">
            <div id="order-form">
                {
                    products.length && products.map((product,ind)=>{
                        return(
                        <Link to={"/product/"+product.id} state={product} className="cart-product" key={ind}>
                            <img src={product.image} alt="" className="product-img"></img>
                            <div className="cart-details">
                                <p className="product-name">{product.name.slice(0,70)}</p>
                                <div className="modify-action-btns">
                                    <p className="product-price">{product.price}/-</p>
                                    <div className="modify-quantity"> 
                                        <button type="button" id={`sub-${product.id}`} className="quantity-btn add-quantity btn primary-btn" onClick={(e)=>updateQuantity(e,ind,product.cart_id,'sub')}>-</button>
                                        <p className="quantity">{product.quantity}</p>
                                        <button type="button" id="add-{{product.id}}" className="quantity-btn sub-quantity btn primary-btn" onClick={(e)=>updateQuantity(e,ind,product.cart_id,'add')}>+</button>
                                        <button className="delete-btn" onClick={(e)=>delectProduct(e,product.cart_id)}><img src="/images/trash.png" alt="" className="icon-img delete"></img></button>
                                    </div>
                                </div>
                            </div>
                        </Link>);
                    }) || null
                }
            </div>
            <div id="checkout">
                <div id="checkout-actions">
                    <button className="border-btn" onClick={()=>history.back()}>Cancel</button>
                    <Link to={'/checkout'} state={products} id="checkout-btn" className="btn primary-btn">Confirm Order</Link>
                </div>
            </div>

    </div>

    <div id="confirm-modal" className="">
        <div id="modal-message">
            <h2>Proceed to create order?</h2>
        </div>
        <div id="modal-cnf-btn">
            <button id="cancel-modal" className="cancel-btn btn">Cancel</button>
            <button id="confirm-btn" className="btn primary-btn" onClick={()=>submitConfirmation(user.id)}>Confirm</button>
        </div>
    </div>
    </>
    );
}