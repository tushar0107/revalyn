import axios from "axios";
import { useEffect, useState } from "react";
import { apiUrl } from "../App";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router";



export const AdminProductList = ()=>{
    const navigate = useNavigate();
    const {user,token} = useSelector((state)=>state.user);
    const [products,setProducts] = useState([]);
    const [limit,setLimit] = useState(25);
    const [page,setPage] = useState(0);

    const deleteProduct = (id)=>{
        axios.post(apiUrl+'/admin/products/delete',{id:id},{'headers':{"Authorization":token}}).then((res)=>{
            console.log(res.data.result);
        }).catch(error=>{console.log(error.message)});
    }

    useEffect(()=>{
        axios.post(apiUrl+'/admin/products',{'limit':limit,'offset':page*limit},{'headers':{"Authorization":token}}).then((res)=>{
            setProducts(res.data.result);
        }).catch(error=>{console.log(error.message)});
    },[limit,page]);

    return(
        <div>
            <h1>Products</h1>
            <div className="content-head">
                <select name="limit" className="list-dropdown" value={limit} onChange={(e)=>{setLimit(e.target.value)}}>
                    <option value="25">25</option>
                    <option value="50">50</option>
                    <option value="100">100</option>
                </select>
                <button className="btn primary-btn" onClick={()=>navigate('/admin/product/add')}>Add</button>
            </div>
            <table id="tabel-list">
                <thead>
                    <tr>
                        <th>Sr no.</th>
                        <th>Product Name</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        products ? products.map((prod,ind)=>{
                            return (
                                <tr key={ind}>
                                    <td>{ind+1}</td>
                                    <td className="text-left">
                                        <Link to={`/admin/product/${prod.id}`} state={prod}>{prod.name}</Link>
                                    </td>
                                    <td className="admin-action-btns">
                                        <Link to={"/admin/product/"+prod.id} className="secondary-btn admin-action-btn" state={prod}>
                                            <img src="/images/view.png" alt="" />
                                        </Link>
                                        <button className="admin-action-btn btn secondary-btn" onClick={()=>deleteProduct(prod.id)}>
                                            <img src="/images/trash.png" alt="delete" ></img>
                                        </button>
                                    </td>
                                </tr>
                            )
                        }) : null
                    }
                </tbody>
            </table>
            <div className="pagination-container">
                {page>0?<button className="btn secondary-btn" onClick={()=>setPage(page>0?page-1:0)}>Previous</button>:null}
                <button className="btn primary-btn" onClick={()=>setPage(page+1)}>Next</button>
            </div>
        </div>
    );
}