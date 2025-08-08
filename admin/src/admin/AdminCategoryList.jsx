import axios from "axios";
import { useEffect, useState } from "react";
import { apiUrl } from "../App";
import { useSelector } from "react-redux";




const AdminCategoryList = ()=>{
    const {user,token} = useSelector((state)=>state.user);
    const [categoryName,setCategoryName] = useState('');
    const [categories,setCategories] = useState([]);
    const [search,setSearch] = useState('');
    const [limit,setLimit] = useState(25);
    const [page,setPage] = useState(0);

    const [openPop,setOpenPop] = useState(false);

    const fetchCategories = ()=>{
        axios.post(apiUrl+'/admin/categories',{search:search,limit:limit,page:page},{'headers':{"Authorization":token}}).then((res)=>{
            if(res.data.status==true){
                setCategories(res.data.result);
            }
        }).catch((error)=>{console.log(error)});
    }

    const addCategory = ()=>{
        axios.post(apiUrl+'/admin/categories/add',{name:categoryName},{'headers':{"Authorization":token}}).then((res)=>{
            if(res.data.status==true){
                console.log(res.data);
                fetchCategories();
            }
        }).catch((error)=>{console.log(error)});
    }

    const deleteCategory = ()=>{
        axios.post(apiUrl+'/admin/categories/delete',{id:id},{'headers':{"Authorization":token}}).then((res)=>{
            if(res.data.status==true){
                console.log(res.data);
                fetchCategories();
            }
        }).catch((error)=>{console.log(error)});
    }
    
    const updateCategory = (id)=>{
        axios.post(apiUrl+'/admin/categories/update',{name:categoryName,id:id},{'headers':{"Authorization":token}}).then((res)=>{
            if(res.data.status==true){
                console.log(res.data);
                fetchCategories();
            }
        }).catch((error)=>{console.log(error)});
    }

    useEffect(()=>{
        const timeout = setTimeout(()=>{
            fetchCategories();
        },1500);
        return(()=>{
            clearTimeout(timeout);
        })
    },[search]);

    return(
        <div>
            <div className="d-flex justify-space-between align-center">
                <h1>Categories</h1>
                <button className="btn primary-btn" onClick={()=>{setOpenPop(true)}}>Add</button>
            </div>
            <div className="content-head">
                <select name="limit" className="list-dropdown" value={limit} onChange={(e)=>{setLimit(e.target.value)}}>
                    <option value="25">25</option>
                    <option value="50">50</option>
                    <option value="100">100</option>
                </select>
                <div className="search-option">
                    <input type="text" value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Search Categories"></input>
                    <button className="btn primary-btn">Search</button>
                </div>
            </div>
            <table id="tabel-list">
                <thead>
                    <tr>
                        <th>Sr no.</th>
                        <th>Category Name</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        categories ? categories.map((cat,ind)=>{
                            return(
                                <tr>
                                    <td>{ind+1}</td>
                                    <td>{cat.name}</td>
                                    <td className="d-flex justify-center">
                                        <button className="admin-action-btn btn secondary-btn" onClick={()=>deleteCategory(cat.id)}>
                                            <img src="/images/trash.png" alt="delete" ></img>
                                        </button>
                                    </td>
                                </tr>
                            )
                        }) : null
                    }
                </tbody>
            </table>
            <div className="category-popup-container"  style={{display:openPop?'block':'none'}}>
                <div className="category-popup-modal">
                    <div className="content-head">
                        <h2>Add Category</h2>
                        <button className="btn admin-action-btn secondary-btn" onClick={()=>setOpenPop(false)}>
                            <img src="/images/close.png" alt="" />
                        </button>
                    </div>
                    <p>Category Name</p>
                    <input type="text" value={categoryName} onChange={(e)=>setCategoryName(e.target.value)}></input>
                    <button className="btn primary-btn" onClick={()=>{addCategory()}}>Add</button>
                </div>
            </div>
        </div>
    );
}

export default AdminCategoryList;