'use client';
import { UserState } from "@/components/types";
import { apiurl } from "@/components/Utilities";
import Script from "next/script";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import axios from "axios";
import Loading from "@/components/loading";
import { setloading } from "@/redux/UserSlice";


interface PaymentButtonProps {
    amount: number;
    currency: string;
    orderData: object | any;
    onPaymentSuccess: (response: any) => void;
    onPaymentFailure: (error: any) => void;
    closeCheckout: (value:boolean)=>void;
}

const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;

export const Checkout: React.FC<PaymentButtonProps> = ({ amount, currency, orderData, onPaymentSuccess, onPaymentFailure, closeCheckout })=>{
    
    const {user,token,messages} = useSelector((state:UserState)=>state.user);
    const [address,setAddress] = useState(user?.address);
    const [paymentMode,setPaymentMode] = useState('');
    const [loading,setLoading] = useState(false);
    
    const handlePayment = async (receipt:string) => {
        try {
			setLoading(true);
			const response = await fetch(`${apiurl}/orders/razorpay-order`, {
				method: 'POST',
				headers: {
				'Content-Type': 'application/json',
				},
				body: JSON.stringify({ amount: amount * 100, currency: currency, receipt: receipt }), // amount in paisa
			});
			const order = await response.json();
			console.log('razorpay order response',order);

			const options = {
				key: keyId, // Use public key here
				amount: amount * 100,
				currency: currency,
				name: 'Revalyn',
				description: 'Payment for your order',
				order_id: order.id,
				handler: async function (response: any) {
					console.log('handler response',response);
					const data = {
						razorpayPaymentId: response.razorpay_payment_id,
						razorpayOrderId: response.razorpay_order_id,
						razorpaySignature: response.razorpay_signature,
					};
					// api to verify payment
					if(response){
						axios.post(`${apiurl}/orders/verify-payment`,{...data},{'headers':{"Authorization":token}}).then((res:any)=>{
							if(res.data.status==true){
								axios.post(apiurl+'/orders/create',{
									user_id: user.id,
									products: orderData.products,
									voucher_code: orderData.couponCode,
									shipping_address: address,
									discount_percent: orderData.discountPercent,
									payment_method: paymentMode,
									payment_id: order.id,
									receipt: receipt
								},{'headers':{"Authorization":token}}).then((res)=>{
									console.log(res.data);
									closeCheckout(false);
								}).catch(error=>{
									console.log(error);
								}).finally(()=>{
									setLoading(false);
								});
							}
						}).catch((err)=>{
							console.log(err);
						}).finally(()=>{
							setLoading(false);
						})
					}
				},
				prefill: {
					name: user.first_name + ' ' + user.last_name,
					email: user.email,
				},
				theme: {
					color: '#1a1a1a',
				},

			};

			const payment = new (window as any).Razorpay(options);
			payment.open();
        } catch (error) {
          console.error("Payment initiation failed:", error);
          onPaymentFailure(error);
        }finally{
			setLoading(false);
		}
    };

	
    const checkout = ()=>{
        setLoading(true);
		let receipt ='RVLX_'+Date.now().toString();
		if(paymentMode=='online'){
			handlePayment(receipt);
		}else{
			axios.post(apiurl+'/orders/create',{
				user_id: user.id,
				products: orderData.products,
				voucher_code: orderData.couponCode,
				shipping_address: address,
				discount_percent: orderData.discountPercent,
				payment_method: paymentMode,
				payment_id: null,
				receipt: receipt
			},{'headers':{"Authorization":token}}).then((res)=>{
				console.log(res.data);
				closeCheckout(false);
			}).catch(error=>{
				console.log(error);
			}).finally(()=>{
				setLoading(false);
			});
		}
    }

	return(
		<>
			<div id="checkout-overlay" className="page">
				<Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />
				<div className="container" style={loading?{filter: 'brightness(0.7)', pointerEvents: 'none'}:{}}>
					<div className="card-head">
						<h3>Fill other details</h3>
						<button className="close-btn" onClick={()=>closeCheckout(false)}>
							<svg width="24" height="24" viewBox="0 0 24 24" role="img" aria-label="Close" xmlns="http://www.w3.org/2000/svg" focusable="false">
								<title>Close</title>
								<path d="M6 6 L18 18 M6 18 L18 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
							</svg>
						</button>
					</div>

					<div className="address">
						<label className="form-label">Delivery Address</label>
						<div className="address-input">
							<textarea rows={3} value={address} onChange={(e)=>setAddress(e.target.value)}></textarea>
						</div>
					</div>

					<div className="payment_method">
						<label className="form-label">Payment Method</label>
						<div className="payment-methods-input">
							<label className="custom-radio-inputs">
								<input type="radio" name="payment_method" id="cash_on_delivery" value={paymentMode} onClick={()=>setPaymentMode('cash_on_delivery')} />
								<div>Cash On Delivery</div>
							</label>
							<label className="custom-radio-inputs">
								<input type="radio" name="payment_method" id="online" value='online' onClick={()=>setPaymentMode('online')} />
								<div>Online</div>
							</label>
						</div>
					</div>

					<button className="btn-primary" onClick={()=>{checkout()}}>{paymentMode=='online'?'Make payment':'Create Order'}</button>
				</div>
				{loading?<div className="spinner"></div>:null}
			</div>
		</>
	);
}