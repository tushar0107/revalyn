'use client';
import { UserState } from "@/components/types";
import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import './page.css';
import { pushMessages, updateCart } from "@/redux/UserSlice";
import { apiurl } from "@/components/Utilities";
import Link from "next/link";


export default function Cart(){
    const {user,messages} = useSelector((state:UserState)=>state.user);
    const dispatch = useDispatch();
    const [loading,setLoading] = useState(false);
    const [products,setProducts] = useState([]);
    const [mode,setMode] = useState('mode');



    const delectProduct = async(e:any,id:any)=>{
        e.preventDefault();
        setLoading(true);
        axios.post(apiurl+"/cart/delete/"+id,{id:id},{'headers':{"Authorization":user.token}}).then((res)=>{
            console.log(res.data);
        }).catch((error)=>{
            console.log(error.response);
        }).finally(()=>{
            setLoading(false);
        });
    }

    const updateQuantity = (ind:number,cart_id:string,action:string)=>{
        const updated:any = products.map((product:any, index:number) => {
            if (index !== ind) return product;

            const qty = product.quantity;
            const unitPrice = product.price / qty;

            let newQty = qty;
            if (action === 'sub') {
                newQty = Math.max(qty - 1, 1);
            } else if (action === 'add') {
                newQty = qty + 1;
            }
            axios.post(apiurl+"/cart/update",{quantity:qty,cart_id:cart_id},{'headers':{"Authorization":user.token}}).then((res)=>{
                console.log(res.data);
            }).catch((error)=>{
                console.log(error.response);
            }).finally(()=>{
                setLoading(false);
            });

            return {
                ...product,
                quantity: newQty,
                price: unitPrice * newQty,
            };
        });
        setProducts(updated);
    }

    const applyPromo = ()=>{}

    const proceedToCheckout = ()=>{}

    useEffect(()=>{
        console.log('in cart page',user);
        if(user){
            axios.get(apiurl+`/cart/get/${user.id}`,{withCredentials:true,}).then((res)=>{
                console.log('cart, res', res.data);
                setProducts(res.data.result || []);
            }).catch((err)=>{
                dispatch(pushMessages({id:messages.length,type:'error',msg:'Error occured in fetching cart'}));
            });
        }
    },[user]);

    const cartDetails = useMemo(()=>{
        let tax = 0;
        let total = 0;
        let final_price = 0;
        if(products){
            products.forEach((product:any,ind:any)=>{
                total = total + product.price;
            });
            tax = total * 18/100;
            final_price = Math.trunc((tax + total)*100)/100;
        }
        return {total:total,tax:tax,final_price:final_price}
    },[products]);


    return (
        <>
        {/* <div id="cart">
            <div id="order-form">
                {
                    cart.length && cart.map((product:any,ind:any)=>{
                        return(
                        <div className="cart-product" key={ind}>
                            <img src={product.image} alt="" className="product-img"></img>
                            <div className="cart-details">
                                <Link href={{ pathname: `/product/${product.id}`}}><p className="product-name">{product.name.slice(0,70)}</p></Link>
                                <div className="modify-action-btns">
                                    <p className="product-price">{product.price}/-</p>
                                    <div className="modify-quantity"> 
                                        <button type="button" id={`sub-${product.id}`} className="quantity-btn add-quantity btn primary-btn" onClick={(e)=>updateQuantity(ind,product.cart_id,'sub')}>-</button>
                                        <p className="quantity">{product.quantity}</p>
                                        <button type="button" id="add-{{product.id}}" className="quantity-btn sub-quantity btn primary-btn" onClick={(e)=>updateQuantity(ind,product.cart_id,'add')}>+</button>
                                        <button className="delete-btn" onClick={(e)=>delectProduct(e,product.cart_id)}><img src="/images/trash.png" alt="" className="icon-img delete"></img></button>
                                    </div>
                                </div>
                            </div>
                        </div>);
                    }) || null
                }
            </div>
            {cart.length && <div id="checkout">
                <div id="checkout-actions">
                    <button className="border-btn" onClick={()=>history.back()}>Cancel</button>
                    <Link href={'/checkout'} id="checkout-btn" className="btn primary-btn">Confirm Order</Link>
                </div>
            </div> || <p className="text-center">No Products in your cart</p>}

        </div>

        <div id="confirm-modal" className="">
            <div id="modal-message">
                <h2>Proceed to create order?</h2>
            </div>
            <div id="modal-cnf-btn">
                <button id="cancel-modal" className="cancel-btn btn">Cancel</button>
                <Link id="confirm-btn" className="btn primary-btn" href="/checkout">Confirm</Link>
            </div>
        </div> */}
        <div id="cartPage" className="page active">
                <div className="page-container">
                    <div className="container">
                        <div className="page-header">
                            <h1 className="page-title">Shopping Cart</h1>
                            <p className="page-subtitle">Review your selected items</p>
                        </div>

                        {products.length && 
                            <div id="cartWithItems" className="cart-content">
                                <div className="cart-items">
                                    {products.map((product:any,ind:any)=>{
                                        return(<div className="cart-item" data-id="1" key={ind}>
                                            <img src={product.image} alt="Silk Blouse" className="item-image"></img>
                                            <div className="item-details">
                                                <div className="item-name">{product.name.slice(0,70)}</div>
                                                {/* <div className="item-options">Color: Ivory, Size: S</div> */}
                                                <div className="item-price">₹ {product.price}</div>
                                                <div className="item-actions">
                                                    <div className="quantity-controls">
                                                        <button className="qty-btn" onClick={()=>updateQuantity(ind,product.cart_id, 'sub')}>−</button>
                                                        <input type="number" className="qty-input" value={product.quantity} readOnly></input>
                                                        <button className="qty-btn" onClick={()=>updateQuantity(ind, product.cart_id,'add')}>+</button>
                                                    </div>
                                                    <button className="remove-item" onClick={(e)=>delectProduct(e,product.cart_id)}>Remove</button>
                                                </div>
                                            </div>
                                        </div>)
                                    })}
                                </div>

                                <div className="cart-summary">
                                    <div className="summary-title">Order Summary</div>
                                    
                                    <div className="summary-row">
                                        <span>Subtotal ({products.length} item(s))</span>
                                        <span id="subtotal">₹ {cartDetails.total}</span>
                                    </div>
                                    <div className="summary-row">
                                        <span>Shipping</span>
                                        <span id="shipping">Free</span>
                                    </div>
                                    <div className="summary-row">
                                        <span>Tax (18% GST)</span>
                                        <span id="tax">₹ {cartDetails.tax}</span>
                                    </div>
                                    
                                    <div className="promo-code">
                                        <label className="form-label">Promo Code</label>
                                        <div className="promo-input">
                                            <input type="text" placeholder="Enter code" id="promoInput"></input>
                                            <button onClick={()=>applyPromo()}>Apply</button>
                                        </div>
                                    </div>
                                    
                                    <div className="summary-row total">
                                        <span>Total</span>
                                        <span id="total">₹ {cartDetails.final_price}</span>
                                    </div>
                                    
                                    <button className="btn-primary" onClick={()=>proceedToCheckout()}>Proceed to Checkout</button>
                                    <Link href="#" className="btn-secondary">Continue Shopping</Link>
                                </div>
                            </div>
                        || 
                        <div id="emptyCart" className="empty-cart">
                            <div className="empty-cart-icon">🛍️</div>
                            <h3>Your cart is empty</h3>
                            <p>Add some beautiful items to get started</p>
                            <Link href="/" className="btn-primary" style={{maxWidth: '300px', margin: '30px auto'}}>Start Shopping</Link>
                        </div>}

                        
                    </div>
                </div>
            </div>
        </>
    );
}