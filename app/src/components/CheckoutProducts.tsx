import axios from "axios";
import Link from "next/link";
import { useState, useMemo } from "react";
import { useSelector } from "react-redux";
import { Checkout } from "./Checkout";
import { UserState } from "./types";
import { apiurl, Loading } from "./Utilities";

interface PropsValues{
    productsFromProps: any
}

export const CheckoutProducts:React.FC<PropsValues> = ({productsFromProps})=>{
    const {user,} = useSelector((state:UserState)=>state.user);
    const [loading,setLoading] = useState(false);
    const [couponCode,setcouponCode] = useState('');
    const [products,setProducts] = useState(productsFromProps);
    const [discountPercent,setDiscountPercent] = useState(0);
    const [checkoutModal,setCheckoutModal] = useState(false);
    const [orderData,setOrderData] = useState<any>(null);


    const delectProduct = async(e:any,id:any)=>{
        e.preventDefault();
        setLoading(true);
        axios.post(apiurl+"/cart/delete/"+id,{id:id},{'headers':{"Authorization":user.token}}).then((res)=>{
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

            let newQty = qty;
            if (action === 'sub') {
                newQty = Math.max(newQty - 1, 1);
            } else if (action === 'add') {
                newQty = newQty + 1;
            }
            axios.post(apiurl+"/cart/update",{quantity:newQty,cart_id:cart_id},{'headers':{"Authorization":user.token}}).then((res)=>{
                
            }).catch((error)=>{
                console.log(error.response);
            }).finally(()=>{
                setLoading(false);
            });
            return {
                ...product,
                quantity: newQty
            };
        });
        setProducts(updated);
    }

    const cartDetails = useMemo(()=>{
        let tax = 0;
        let total = 0;
        let final_price = 0;
        let discount_price = 0;
        if(products){
            products.forEach((product:any,ind:any)=>{
                total = total + (product.price * product.quantity);
            });
            
            discount_price = Math.trunc(total * discountPercent) / 100;
            
            tax = Math.trunc((total - discount_price) * 18)/100;
            final_price = Math.trunc((tax + total - discount_price)*100)/100;
        }
        return {total:total, tax:tax, final_price:final_price, discount_price: discount_price}
    },[products,discountPercent]);

    const openCheckout = ()=>{
        setOrderData({
            products: products,
            couponCode: couponCode,
            discountPercent: discountPercent
        });
        setCheckoutModal(true);
    }
    
    const applyPromo = ()=>{
        if(couponCode != ''){
            //check coupon code
            setDiscountPercent(Math.floor(Math.random()*30));
        }
    }

    return (
        <>
            <div className="cart-items" style={loading?{filter: 'brightness(0.7)', pointerEvents: 'none'}:{}}>
               
                {products.map((product:any,ind:any)=>{
                    return(
                    <div className="cart-item" data-id="1" key={ind}>
                        <img src={product.image} alt={product.name} className="item-image"></img>
                        <div className="item-details">
                            <div className="item-name">{product.name.slice(0,70)}</div>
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
                

                {discountPercent?
                <div className="summary-row">
                    <span>
                        Coupon Applied: <br />
                        <button type="button" className="inline-btn" onClick={()=>{setcouponCode('');setDiscountPercent(0)}}>Remove</button>
                    </span>
                    <span><strong>{couponCode}</strong></span>
                </div>:
                <div className="summary-row">
                    <div className="promo-code">
                    <label className="form-label">Promo Code</label>
                    <div className="promo-input">
                        <input type="text" value={couponCode} onChange={(e)=>setcouponCode(e.target.value)} placeholder="Enter code" id="promoInput"></input>
                        <button onClick={()=>applyPromo()}>Apply</button>
                    </div>
                </div>
                </div>
                }
                <div className="summary-row">
                    <span>Subtotal ({products.length} item(s))</span>
                    <span id="subtotal">₹ {cartDetails.total}</span>
                </div>
                <div className="summary-row">
                    <span>Shipping</span>
                    <span id="shipping">Free</span>
                </div>

                {discountPercent?<div className="summary-row">
                    <span>Coupon discount ({discountPercent}%)</span>
                    <span className="red-color"><strong>- ₹ {cartDetails.discount_price}</strong></span>
                </div>:null}

                <div className="summary-row">
                    <span>Tax (18% GST)</span>
                    <span id="tax">₹ {cartDetails.tax}</span>
                </div>
                
                
                <div className="summary-row total">
                    <span>Total</span>
                    <span id="total">₹ {cartDetails.final_price}</span>
                </div>
                
                <button className="btn-primary" onClick={()=>openCheckout()}>Proceed to Checkout</button>
                <Link href="/" className="btn-secondary">Continue Shopping</Link>
            </div>
               
				{loading?<Loading/>:null}
            {checkoutModal?
                <Checkout amount={cartDetails.final_price} orderData={orderData} closeCheckout={setCheckoutModal}/>
            :null}
        </>
    );
}