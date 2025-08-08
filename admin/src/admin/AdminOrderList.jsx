import axios from "axios";
import { useEffect, useState } from "react"
import { useSelector } from "react-redux";
import { apiUrl } from "../App";
import { Link, useNavigate } from "react-router";


export const AdminOrderList = ()=>{
    const {user,token} = useSelector((state)=>state.user);
    const [orders,setOrders] = useState([]);
    const [limit,setLimit] = useState(25);
    const [page,setPage] = useState(0);
    const [status,setstatus] = useState(null);
    const navigate = useNavigate();

    useEffect(()=>{
        axios.post(apiUrl+'/admin/orders',{filter:{'status':status,'limit':limit,'offset':page*limit}},{'headers':{"Authorization":token}}).then((res)=>{
            setOrders(res.data.result);
        }).catch(error=>{console.log(error.message)});
    },[limit,page,status]);


    return(
        <div>
            <h1>Orders</h1>
            <div className="content-head">
                <select name="limit" className="list-dropdown" value={limit} onChange={(e)=>{setLimit(e.target.value)}}>
                    <option value="25">25</option>
                    <option value="50">50</option>
                    <option value="100">100</option>
                </select>
                <select name="status" id="" className="list-dropdown" value={status} onChange={(e)=>setstatus(e.target.value)}>
                    <option value="">Status</option>
                    <option value="Pending">Pending</option>
                    <option value="Completed">Completed</option>
                    <option value="Out For Delivery">Out for Delivery</option>
                </select>
            </div>
            <div className="table-container">
                <table id="tabel-list">
                    <thead>
                        <tr><th>Sr no.</th>
                        <th>Status</th>
                        <th>Total Amount</th>
                        <th>Address</th>
                        <th>Order Date</th>
                        <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            orders ? orders.map((order,ind)=>{
                                const order_date = new Date(order.order_date);
                                return (
                                    <tr key={ind}>
                                        <td>{ind+1}</td>
                                        <td>{order.status}</td>
                                        <td>{order.total_amount}</td>
                                        <td>{order.shipping_address}</td>
                                        <td>{order_date.toGMTString()}</td>
                                        <td>
                                            <Link to={"/admin/order/"+order.order_id} className="secondary-btn admin-action-btn" state={order}>
                                                <img src="/images/view.png" alt="" />
                                            </Link>
                                        </td>
                                    </tr>
                                )
                            }) : null
                        }
                    </tbody>
                </table>
            </div>
            <div className="pagination-container">
                {page>0?<button className="btn secondary-btn" onClick={()=>setPage(page>0?page-1:0)}>Previous</button>:null}
                <button className="btn primary-btn" onClick={()=>setPage(page+1)}>Next</button>
            </div>
        </div>
    )
}