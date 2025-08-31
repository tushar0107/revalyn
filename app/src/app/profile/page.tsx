'use client';
import Loading from "@/components/loading";
import { Alert, apiurl } from "@/components/Utilities";
import { addMessage, login } from "@/redux/UserSlice";
import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";



export default function Profile(){
    const {user,isAuthenticated,messages} = useSelector((state:any)=>state.user);
    const dispatch = useDispatch();
    const [page,setPage] = useState('login');
    const [loading,setLoading] = useState(false);
    const [passShow,setPassShow] = useState(false);
    const [formdata,setFormdata] = useState({
        first_name: '',
        last_name:'',
        phone: '',
        email: '',
        password: '',
        conf_password: ''
    })


    useEffect(()=>{
        console.log(user);
    },[]);

    const handleChange = (e:any)=>{
        setFormdata({...formdata,[e.target.name]:e.target.value});
    }

    const customer = {
        plot_no:'340',
        streetaddr:'Akash Nagar',
        city:'Nagpur',
        pincode:'440034'
    }

    const checkpass = ()=>{}

    const handleLogin = async()=>{
        try{
            setLoading(true);
            const res = await axios.post(apiurl+'/user/login',{phone:formdata.phone,password:formdata.password})
            if(res.data.status===true){
                dispatch(login(res.data.result));
            }else{
                console.log(res.data.message);
                alert(res.data.message);
            }
        }catch(error:any){
            console.log(error.response.data);
                alert(error.response.data.message);
        }finally{
            setLoading(false);
        }
    }

    const handleSubmit = async()=>{
        setLoading(true);
        axios.post(apiurl+'/user/register',formdata).then((res)=>{
            if(res.data.status===true){
                dispatch(login(res.data.result));
            }else{
                console.log(res.data.message);
                alert(res.data.message);
            }
        }).catch((error)=>{
            console.log(error.response.data);
                alert(error.response.data.message);
        }).finally(()=>{
            setLoading(false);
        });
    }

    if(page==='login'){
        return(<>
            {isAuthenticated?
                    <div id="profile-container">
                        <div id="profile-head">
                            <img src="/images/user.png" alt="profile" id="profile-img"></img>
                        </div>
                        <div id="profile-card">
                            <h2>{user.first_name} {user.last_name}</h2>
                            <p>{user.email}</p>
                            <p>{user.phone}</p>
                            <address>
                                <strong>Address: </strong>{customer.plot_no}, {customer.streetaddr}, {customer.city}-{customer.pincode}
                            </address>
                            <Link href={'/orders'}>Go to Orders</Link>
                        </div>
                    </div>
            :
                <div id="login-modal">
                    <h3>Login</h3>
                    <div id="form">
                        <input type="number" name="phone" placeholder="Enter mobile" value={formdata.phone} onChange={(e)=>handleChange(e)} required></input>
                        <div className="password-toggle">
                            <input type={passShow?"text":"password"} name="password" id="password" value={formdata.password} onChange={(e)=>handleChange(e)} className="password input" placeholder="Enter Password" required></input>
                            <button type="button" className="icon-img view" onClick={()=>setPassShow(!passShow)}><img src={`/images/${passShow?'hide':'view'}.png`} alt="" id="pass-eye"></img></button>
                        </div>
                        <button type="submit" className="btn submit primary-btn" onClick={()=>handleLogin()}>Login</button>
                        <h3>OR</h3>
                        <button type="button" className="sign-up-btn btn primary-btn" id="sign-up-show" onClick={()=>setPage('register')}>Sign Up</button>
                    </div>
                    {loading?<Loading/>:null}
                </div>
            }
            {loading?<Loading/>:null}
        </>);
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
                {loading?<Loading/>:null}
            </div>
        );
    }
}