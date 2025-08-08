import axios from "axios";
import { useState } from "react";
import { apiUrl } from "../App";
import { useSelector } from "react-redux";


const AdminUserCreate = ()=>{
    const {token} = useSelector((state)=>state.user);

    const [user,setUser] = useState({first_name:'',last_name:'',email:'',phone:'',address:'',user_type:''});
    
    const handleChange = (e)=>{
        setUser({...user,[e.target.name]:e.target.value});
    }

    const handleSubmit = ()=>{
        axios.post(apiUrl+'/admin/user/create',{...user},{'headers':{"Authorization":token}}).then((res)=>{
            if(res.data.status==true){
                console.log(res.data);
            }
        }).catch((error)=>{console.log(error)});
    }
    
    return(
        <div className="add-page">
        <h1>Create User</h1>
            <form className="product-form">
                <label>User First Name:
                    <input type="text" name="first_name" value={user.first_name} onChange={handleChange} ></input>
                </label>

                <label> User Last Name:
                    <input type="text" name="last_name" value={user.last_name} onChange={handleChange} ></input>
                </label>

                <label> Phone:
                    <input type="number" name="phone" value={user.phone} onChange={handleChange} step="0.01"></input>
                </label>

                <label>Email:
                    <input type="text" name="email" value={user.email} onChange={handleChange} ></input>
                </label>

                <label>Address:
                    <textarea name="address" id="address" value={user.address} onChange={handleChange}></textarea>
                </label>

                <select name="user_type" id="user_type" className="list-dropdown" value={user.user_type} onChange={handleChange}>
                    <option value="customer">Customer</option>
                    <option value="admin">Admin</option>
                    <option value="delivery_boy">Delivery Boy</option>
                </select>
                <button type="button" className='btn primary-btn form-button' onClick={handleSubmit}>Create</button>
            </form>
        </div>
    );

}

export default AdminUserCreate;