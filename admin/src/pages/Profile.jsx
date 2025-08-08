import axios from "axios";
import { useEffect, useState } from "react"
import { apiUrl, AppContext } from "../App";
import { useDispatch, useSelector } from "react-redux";
import { login, logout } from "../context/userSlice";
import { Link, useNavigate } from "react-router";
import { useContext } from "react";
import SupabaseAuth from "../components/SupabaseAuth";


export const Profile = ()=>{
    const {user,isAuthenticated} = useSelector((state)=>state.user);
    const dispatch = useDispatch();
    const navigate= useNavigate();
    const [openAdminPop,setOpenAdminPop] = useState(false);
    const [page,setPage] = useState('login');
    const {setLoading} = useContext(AppContext);
    const [passShow,setPassShow] = useState(false);
    const [formdata,setFormdata] = useState({
        first_name: '',
        last_name:'',
        phone: '',
        email: '',
        password: '',
        conf_password: ''
    })

    const [messages,setMessages] = useState('');

    useEffect(()=>{
        console.log(user);
    },[]);

    const handleChange = (e)=>{
        setFormdata({...formdata,[e.target.name]:e.target.value});
    }

    const customer = {
        plot_no:'340',
        streetaddr:'Akash Nagar',
        city:'Nagpur',
        pincode:'440034'
    }


    const handleLogin = async()=>{
        try{
            setLoading(true);
            const res = await axios.post(apiUrl+'/user/login',{phone:formdata.phone,password:formdata.password})
            if(res.data.status===true){
                setLoading(false);
                dispatch(login(res.data.result));
                if(res.data.user.user_type=='admin'){
                    navigate('/admin/dashboard',{replace:true});
                }
            }else{
                console.log(res.data.message);
            }
        }catch{(error)=>{
            console.log(error.response.data);
        }}finally{()=>{
            setLoading(false);
        }}
    }

    const handleSubmit = async()=>{
        setLoading(true);
        axios.post(apiUrl+'/user/register',formdata).then((res)=>{
            if(res.data.status===true){
                dispatch(login(res.data.result));
            }else{
                console.log(res.data.message);
            }
        }).catch((error)=>{
            console.log(error.response.data);
        }).finally(()=>{
            setLoading(false);
        });
    }

    if(page==='login'){
        if (isAuthenticated){
            if(user.user_type=='admin'){
                return(
                    <>
                        <div id="profile-container">
                            <div id="profile-head">
                                <img src="/images/user.png" alt="profile" id="profile-img"></img>
                            </div>
                            <div id="profile-card">
                                <h2>{user.first_name} {user.last_name}</h2>
                                <h4>{user.email}</h4>
                                <h4>{user.phone}</h4>
                            </div>
                        </div>
                        <div className="profile-contents">
                            <button className="btn primary-btn" onClick={()=>setOpenAdminPop(true)}>Go to Dashboard</button>
                        </div>
                        {openAdminPop?<SupabaseAuth/>:null}
                    </>
                )
            }else{
                return (
                    <>
                        <div id="profile-container">
                            <div id="profile-head">
                                <img src="/images/user.png" alt="profile" id="profile-img"></img>
                            </div>
                            <div id="profile-card">
                                <h2>{user.first_name} {user.last_name}</h2>
                                <h2>{user.username}</h2>
                            </div>
                        </div>
                        <div id="user-details">
                            <address>
                                <strong>Address: </strong>{customer.plot_no}, {customer.streetaddr}, {customer.city}-{customer.pincode}
                            </address>
                            <Link to={'/orders'}>Go to Orders</Link>
                        </div>
                    </>
                );
            }
        }else{
            return(
                <div id="login-modal">
                    <h3>Login</h3>
                    <div id="form">
                        {/* {%for message in messages%} */}
                        {/* <span>{message}</span> */}
                        {/* {% endfor %} */}
                        <input type="number" name="phone" placeholder="Enter mobile" value={formdata.phone} onChange={(e)=>handleChange(e)} required></input>
                        <div htmlFor="password" className="password-toggle">
                            <input type={passShow?"text":"password"} name="password" id="password" value={formdata.password} onChange={(e)=>handleChange(e)} className="password input" placeholder="Enter Password" required></input>
                            <button type="button" className="icon-img view" onClick={()=>setPassShow(!passShow)}><img src={`/images/${passShow?'hide':'view'}.png`} alt="" id="pass-eye"></img></button>
                        </div>
                        <button type="submit" className="btn submit primary-btn" onClick={()=>handleLogin()}>Login</button>
                        <h3>OR</h3>
                        <button type="button" className="sign-up-btn btn primary-btn" id="sign-up-show" onClick={()=>setPage('register')}>Sign Up</button>
                    </div>
                </div>
            );
        }
    }else{
        return(
            <div id="register-modal">
                <h3>Sign Up</h3>
                <div id="form">
                    <input type="text" name="first_name" value={formdata.first_name} onChange={(e)=>handleChange(e)} placeholder="First Name" required></input>
                    <input type="text" name="last_name" value={formdata.last_name} onChange={(e)=>handleChange(e)} placeholder="Last Name" required></input>
                    <input type="number" name="phone" value={formdata.phone} onChange={(e)=>handleChange(e)} placeholder="Enter Mobile" required></input>
                    <input type="email" name="email" value={formdata.email} onChange={(e)=>handleChange(e)} placeholder="Email" required></input>
                    <label htmlFor="password" className="password-toggle">
                        <input type={passShow?"text":"password"} name="password" id="reg-password" value={formdata.password} onChange={(e)=>handleChange(e)} className="password input" onKeyUp={()=>checkpass()} placeholder="Enter Password" required></input>
                        <button type="button" className="icon-img view" onClick={()=>setPassShow(!passShow)}><img src={`/images/${passShow?'hide':'view'}.png`} alt="" id="pass-eye"></img></button>
                    </label>
                    <small id="err-text">Passwords doesn't match</small>
                    <label htmlFor="password" className="password-toggle">
                        <input type={passShow?"text":"password"} name="conf_password" id="reg-conf-password" value={formdata.conf_password} onChange={(e)=>handleChange(e)} className="password input" onKeyUp={()=>checkpass()} placeholder="Confirm Password" required></input>
                        <button type="button" className="icon-img view" onClick={()=>setPassShow(!passShow)}><img src={`/images/${passShow?'hide':'view'}.png`} alt="" id="pass-eye"></img></button>    
                    </label>
                    <button type="submit" id="submit-btn" className="submit btn primary-btn" onClick={handleSubmit}>Submit</button>
                    <h3>OR</h3>
                    <button type="button" id="login-show" className="btn primary-btn" onClick={()=>setPage('login')}>Login</button>
                </div>
            </div>
        );
    }
}