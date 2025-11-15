'use client';
import './page.css';
import { useEffect, useState } from "react";
import { useSearchParams } from 'next/navigation';
import { CheckoutProducts } from '@/components/CheckoutProducts';


export default function CheckoutOrder (){
    const searchParams = useSearchParams();    
    
    const [orderProducts,setOrderProducts] = useState<any>(null);

    // set product values
    useEffect(()=>{
        const prod:any = {quantity: 1};
        searchParams.forEach((val,key)=>{prod[key] = val});
        setOrderProducts(prod);
    },[]);

    
    return (
        <>
            <div id="single-checkout">
                <h2 className="heading">Checkout</h2>
                <div className="order-form">
                    {orderProducts?
                        <CheckoutProducts productsFromProps={[orderProducts]}/>
                    :null}
                </div>
            </div>
        </>
    );
}