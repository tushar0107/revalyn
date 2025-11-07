
interface OrderProps{
    order: any;
    setOrder: (value:any)=>void
}

export const OrderDetails:React.FC<OrderProps> = ({order,setOrder})=>{

    return(
        <div className="popup-container">
            <div className="backdrop"></div>
            <div className="popup-card">
                <div className="card-head">
                    <h4 className="">Order {order?.order_id}</h4>
                    <button className="close-btn" onClick={()=>setOrder(null)}>
                        <svg width="24" height="24" viewBox="0 0 24 24" role="img" aria-label="Close" xmlns="http://www.w3.org/2000/svg" focusable="false">
                            <title>Close</title>
                            <path d="M6 6 L18 18 M6 18 L18 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                        </svg>
                    </button>
                </div>
                <div className="card-body">
                    <h3>Products Summary</h3>
                    {order?.items?.map((item:any,ind:number)=>{
                        return(<div className="cart-item" data-id="1" key={ind}>
                            <img src={item.image} alt="Silk Blouse" className="item-image"></img>
                            <div className="item-details">
                                <div className="item-name">{item.name.slice(0,70)}</div>
                                <div className="item-price">₹ {item.price}</div>
                                <p>X {item.quantity}N</p>
                            </div>
                        </div>)
                    })}
                    <div className="summary-row">
                        <span>Order placed on </span>
                        <span> <strong>{new Date(order?.order_date).toDateString()}</strong></span>
                    </div>
                    <div className="summary-row">
                        <span>Total amount</span>
                        <span>₹ {order?.actual_amount}</span>
                    </div>
                    <div className="summary-row">
                        <span>Discount</span>
                        <span>-₹ {Math.trunc((order?.actual_amount - order?.total_amount)*100)/100}</span>
                    </div>
                    <div className="summary-row">
                        <span>Final amount</span>
                        <span>₹ {order?.total_amount}</span>
                    </div>
                    <div className="summary-row">
                        <span>Coupon Applied</span>
                        <span>{order?.voucher_code || '-----'}</span>
                    </div>
                    <div className="summary-row">
                        <span>Shipping</span>
                        <span>Free</span>
                    </div>
                    <div className="summary-row">
                        <span>Delivery Status</span>
                        <span>{order?.status}</span>
                    </div>
                    <div className="summary-row">
                        <span>Shipping Address</span>
                        <span><em>{order?.shipping_address}</em></span>
                    </div>
                </div>
            </div>
        </div>
    );
}