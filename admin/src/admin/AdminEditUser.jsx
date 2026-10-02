import axios from "axios";
import { useState,useEffect } from "react";
import { apiUrl } from "../App";
import { useSelector } from "react-redux";
import { useParams } from "react-router";



export const AdminEditUser = ()=>{
    const {id} = useParams();
    const {token} = useSelector((state)=>state.user);

    const [userObj,setUserObj] = useState({});
    
    const handleChange = (e)=>{
        setUserObj({...userObj,[e.target.name]:e.target.value});
    }

    useEffect(()=>{
        axios.get(apiUrl+`/admin/user/${id}`).then((res)=>{
            if(res.data.status == true){
                console.log(res.data);
                setUserObj(res.data.result);
                
            }
        });
    },[]);

    const handleSubmit = ()=>{
        axios.post(apiUrl+'/admin/user/edit',{...userObj},{'headers':{"Authorization":token}}).then((res)=>{
            console.log(res.data);
            if(res.data.status==true){
                console.log(res.data);
                setUserObj(res.data.result);
            }
        }).catch((error)=>{console.log(error)});
    }

    return(
        <div className="add-page">
        <h1>Edit User</h1>
            <form className="product-form">
                <label>User First Name:
                    <input type="text" name="first_name" value={userObj.first_name} onChange={handleChange} ></input>
                </label>

                <label> User Last Name:
                    <input type="text" name="last_name" value={userObj.last_name} onChange={handleChange} ></input>
                </label>

                <label> Phone:
                    <input type="number" name="phone" value={userObj.phone} onChange={handleChange} step="0.01"></input>
                </label>

                <label>Email:
                    <input type="text" name="email" value={userObj.email} onChange={handleChange} ></input>
                </label>

                <label>Address:
                    <textarea name="address" id="address" value={userObj.address} onChange={handleChange}></textarea>
                </label>

                <select name="user_type" id="user_type" className="list-dropdown" value={userObj.user_type} onChange={handleChange}>
                    <option value="customer">Customer</option>
                    <option value="admin">Admin</option>
                    <option value="delivery_boy">Delivery Boy</option>
                </select>
                <button type="button" className='btn primary-btn form-button' onClick={handleSubmit}>Create</button>
            </form>
        </div>
    );
}

