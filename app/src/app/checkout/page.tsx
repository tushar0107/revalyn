'use client';
import { useContext, useEffect, useState } from "react";
import { useSelector } from "react-redux"
import axios from "axios";
import { apiurl } from "@/components/Utilities";
import { useSearchParams } from "next/navigation";


export default function Checkout (){
    const {user,token,cart} = useSelector((state:any)=>state.user);
    const [voucher,setVoucher] = useState('');
    const [address,setAddress] = useState(user?.address);
    const [addressSelected,setAddressSelected] = useState(true);
    const [discount,setDiscount] = useState(0);
    const [loading, setLoading] = useState(false);
    
    const searchParams = useSearchParams();
    const id = searchParams.get('id');
    const name = searchParams.get('name');
    const price = searchParams.get('price');
    const image = searchParams.get('image');
    const quantity = searchParams.get('quantity');
    const isCart:any = searchParams.get('cart');
    
    const [orderProducts,setOrderProducts] = useState<any>([]);

    useEffect(()=>{
        console.log('cart',cart);
        console.log('iscart',isCart);
        if(isCart){
            setOrderProducts(cart);
        }else{
            setOrderProducts([{id:id,name:name,price:price,image:image,quantity:quantity}]);
        }
    },[]);

    const updateQuantity = (e:any,ind:any,action:any)=>{
        e.preventDefault();
        const updated = orderProducts.map((product:any, index:any) => {
            if (index !== ind) return product;

            const qty = product.quantity;
            const unitPrice = product.price / qty;

            let newQty = qty;
            if (action === 'sub') {
                newQty = Math.max(qty - 1, 1);
            } else if (action === 'add') {
                newQty = qty + 1;
            }

            return {
                ...product,
                quantity: newQty,
                price: unitPrice * newQty,
            };
        });
        setOrderProducts(updated);
    }

    const delectProduct = async(e:any,id:any)=>{
        e.preventDefault();
        setOrderProducts(cart.filter((ele:any,ind:any)=>ind!=id));
    }

    const updateAddress = (e:any)=>{
        setAddressSelected(!addressSelected);
        if(e.target.checked==false){
            setAddress('');
        }else{
            setAddress(user.address);
        }
    }

    const checkout = ()=>{
        setLoading(true);
        axios.post(apiurl+'/orders/create',{user_id:user.id,products:orderProducts,voucher_code:voucher,shipping_address:address,disount_percent:discount},{'headers':{"Authorization":token}}).then((res)=>{
            console.log(res.data);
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
                    orderProducts.length && orderProducts.map((product:any,ind:any)=>{
                        return(
                        <div className="cart-product" key={ind}>
                            <img src={product?.image} alt="" className="product-img"></img>
                            <div className="cart-details">
                                <p className="product-name">{product?.name?.slice(0,70)}</p>
                                <div className="modify-action-btns">
                                    <p className="product-price">{product?.price}/-</p>
                                    <div className="modify-quantity"> 
                                        <button type="button" id={`sub-${product?.id}`} className="primary-btn btn" onClick={(e)=>updateQuantity(e,ind,'sub')}>-</button>
                                        <p className="quantity">{product?.quantity}</p>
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
            <button id="confirm-btn" className="btn btn-blue" onClick={()=>{}}>Confirm</button>
        </div>
    </div>
    </>
    );
}