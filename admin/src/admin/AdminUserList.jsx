import axios from "axios";
import { useEffect, useState } from "react"
import { useSelector } from "react-redux";
import { apiUrl } from "../App";
import { Link, useNavigate } from "react-router";


export const AdminUserList = ()=>{
    const {token} = useSelector((state)=>state.user);
    const [users,setUsers] = useState([]);
    const [limit,setLimit] = useState(25);
    const [page,setPage] = useState(0);
    const navigate = useNavigate();

    useEffect(()=>{
        axios.post(apiUrl+'/admin/users',{'limit':limit,'offset':page*limit},{'headers':{"Authorization":token}}).then((res)=>{
            setUsers(res.data.result);
        }).catch(error=>{console.log(error.message)});
    },[limit,page]);


    return(
        <div>
            <h1>Users</h1>
            <div className="content-head">
                <select name="limit" className="list-dropdown" value={limit} onChange={(e)=>{setLimit(e.target.value)}}>
                    <option value="25">25</option>
                    <option value="50">50</option>
                    <option value="100">100</option>
                </select>
                <button className="btn primary-btn" onClick={()=>navigate('/admin/user/add')}>Add</button>
            </div>
            <div className="table-container">
                <table id="tabel-list">
                    <thead>
                        <tr><th>Sr no.</th>
                        <th>User's Name</th>
                        <th>Phone</th>
                        <th>Email</th>
                        <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            users ? users.map((user,ind)=>{
                                return (
                                    <tr key={ind}>
                                        <td>{ind+1}</td>
                                        <td>
                                            <a href={`/admin/user/${user.id}`}>{user.first_name} {user.last_name}</a>
                                        </td>
                                        <td>{user.phone}</td>
                                        <td>{user.email}</td>
                                        <td className="admin-action-btns">
                                            <Link to={"/admin/users/edit/"+user.id} className="secondary-btn admin-action-btn" state={user}>
                                                <img src="/images/view.png" alt="" />
                                            </Link>
                                            <button className="admin-action-btn btn secondary-btn" onClick={()=>{}}>
                                                <img src="/images/trash.png" alt="delete" ></img>
                                            </button>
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