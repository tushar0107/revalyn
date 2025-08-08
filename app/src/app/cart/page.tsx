'use client';
import { apiurl } from "@/components/Utilities";
import { updateCart } from "@/redux/UserSlice";
import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";



export default function Cart(){
    const {user,cart} = useSelector((state:any)=>state.user);
    const dispatch = useDispatch()
    // const {loading,setLoading,message,setMessage} = useContext(AppContext);
    const [loading,setLoading] = useState(false);
    const [products,setProducts] = useState<any>(cart);


    useEffect(()=>{
        console.log(user);
        if(user){
            setLoading(true);
            axios.get(apiurl+'/cart/get/'+user.id,{'headers':{"Authorization":user.token}}).then((res)=>{
                dispatch(updateCart(res.data.result));
            }).catch((error)=>{
                console.log(error.response);
            }).finally(()=>{
                setLoading(false);
            });
        }
    },[user]);

    const submitConfirmation = (id:any)=>{}

    const delectProduct = async(e:any,id:any)=>{
        e.preventDefault();
        setLoading(true);
        axios.post(apiurl+"/cart/delete/"+id,{},{'headers':{"Authorization":user.token}}).then((res)=>{
            console.log(res.data);
        }).catch((error)=>{
            console.log(error.response);
        }).finally(()=>{
            setLoading(false);
        });
    }

    const updateQuantity = (e:any,ind:any,cart_id:any,action:any)=>{
        e.preventDefault();
        const updated = products.map((product:any, index:any) => {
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
        dispatch(updateCart(updated));
    }


    useEffect(()=>{
        console.log('cart',cart);
    },[cart]);


    return (
        <>
        <div id="cart">
            <div id="order-form">
                {
                    cart.length && cart.map((product:any,ind:any)=>{
                        return(
                        <Link href={{ pathname: `/product/${product.id}`, query: { fromSearch: 'false' } }} className="cart-product" key={ind}>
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
            {cart.length && <div id="checkout">
                <div id="checkout-actions">
                    <button className="border-btn" onClick={()=>history.back()}>Cancel</button>
                    <Link href={'/checkout?cart=true'} id="checkout-btn" className="btn primary-btn">Confirm Order</Link>
                </div>
            </div> || <p className="text-center">No Products in your cart</p>}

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