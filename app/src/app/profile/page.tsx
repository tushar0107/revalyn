'use client';
import { apiurl } from "@/components/Utilities";
import { login, logout } from "@/redux/UserSlice";
import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import './profile.css';
import { UserState } from "@/components/types";
import { OrderDetails } from "./OrderDetails";
import { NewAddress } from "./NewAddress";


export default function Profile(){
    const {user,isAuthenticated} = useSelector((state:UserState)=>state.user);
    const dispatch = useDispatch();
    const [page,setPage] = useState('login');
    const [loading,setLoading] = useState(false);
    const [passShow,setPassShow] = useState(false);
    const [otpReady,setOtpReady] = useState({'mobile':false,'email':false});
    const [otp,setOtp] = useState<any>();
    const [verified,setVerified] = useState({'mobile':false,'email':false});
    
    const [formdata,setFormdata] = useState({
        first_name: '',
        last_name:'',
        phone: '',
        email: '',
        password: '',
        conf_password: ''
    });
    const [addresses,setAddresses] = useState([{'type':'Profile address','address':user?.address}]);
    const [newAddress,setNewAddress] = useState<any>(null);
    const [addressPop,setAddressPop] = useState(false);
    const [section,showSection] = useState('login');
    const [orders,setOrders] = useState([]);
    const [summaryOrder,setSummaryOrder] = useState<any>(null);
    const [newPass,setNewPass] = useState('');
    const [currPass,setCurrPass] = useState('');
    const [newPassAgain,setNewPassAgain] = useState('');


    useEffect(()=>{
        console.log('abc',user);
        if(isAuthenticated && user){
            showSection('profile');
            (async()=>{
                try{
                    setLoading(true);
                    const res = await axios.post(apiurl+'/order-details/get',{user_id:user.id});
                    if(res.data.status===true){
                        setOrders(res.data.result);
                    }else{
                        console.log(res.data.message);
                    }
                }catch(error:any){
                    console.log(error);
                }finally{
                    setLoading(false);
                }
            })();
        }
    },[isAuthenticated]);

    const handleChange = (e:any)=>{
        if(e.target.name=="fullName"){
            const name = e.target.value.split(' ');
            if(name.length > 1){
                setFormdata({...formdata,first_name:name[0],last_name:name.splice(1).join(' ')});
            }else{
                setFormdata({...formdata,first_name:name[0],last_name:''});
            }
        }else{
            setFormdata({...formdata,[e.target.name]:e.target.value});
        }
    }

    useEffect(()=>{
        if(addressPop == false && newAddress){
            setAddresses([...addresses,newAddress]);
        }
    },[addressPop]);
    
    const deleteAddress = (ind:number)=>{}

    const handleLogin = async()=>{
        try{
            setLoading(true);
            const res = await axios.post(apiurl+'/user/login',{phone:formdata.phone,password:formdata.password})
            if(res.data.status===true){
                dispatch(login(res.data.result));
                showSection('profile');
            }else{
                alert(res.data.message);
            }
        }catch(error:any){
            console.log(error.message);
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

    const saveProfile = async()=>{
        console.log(formdata);
        const res = await axios.post(apiurl + '/user/update',formdata);
        console.log(res.data);
        dispatch(login(res.data.result));
    }

    const togglePreference = (ele:any)=>{}

    const changePassword = async()=>{
        if(newPass == newPassAgain){
            const res = await axios.post(apiurl + '/user/change-password',{id:user.id,newPass,currPass,newPassAgain});
            console.log(res.data);
            alert(res.data.message);
            if(res.data.status==true){
                setNewPass('');
                setCurrPass('');
                setNewPassAgain('');
            }
        }else{
            alert('New password and confirm password does not match')
        }
    }

    const verifyOtp = (action:string)=>{
        if(action=='request'){
            axios.post(apiurl+'/send-email-request-otp',{email:formdata.email}).then((res)=>{
                setOtpReady({...otpReady,email:true});
            });
        }else if(action=='verify'){
            axios.post(apiurl+'/send-email-verify-otp',{email:formdata.email,otp:otp}).then((res)=>{
                setVerified({...verified,email:true});
            });
        }
    }

    return (
        <>
        <main className="profile-section">
            <div className="container">
                <div className="profile-header">
                    <div className="profile-avatar" onClick={()=>{}}>
                    </div>
                    <div className="profile-info">
                        <h1>{(user?.first_name || "") +" "+(user?.last_name || "")}</h1>
                    </div>
                </div>

                <div className="dashboard-grid">
                    <aside className="sidebar">
                        {isAuthenticated?<div className="card">
                            <h2 className="profile-menu-heading">Account Menu</h2>
                            <div className={`menu-item ${section=="profile"?'active':''}`} onClick={()=>showSection('profile')}>
                                <span className="menu-icon">👤</span>
                                <span className="menu-text">Profile Information</span>
                            </div>
                            <div className={`menu-item ${section=="orders"?'active':''}`} onClick={()=>showSection('orders')}>
                                <span className="menu-icon">📦</span>
                                <span className="menu-text">Order History</span>
                            </div>
                            <div className={`menu-item ${section=="addresses"?'active':''}`} onClick={()=>showSection('addresses')}>
                                <span className="menu-icon">📍</span>
                                <span className="menu-text">Addresses</span>
                            </div>
                            <div className={`menu-item ${section=="preferences"?'active':''}`} onClick={()=>showSection('preferences')}>
                                <span className="menu-icon">⚙️</span>
                                <span className="menu-text">Preferences</span>
                            </div>
                            <div className={`menu-item ${section=="security"?'active':''}`} onClick={()=>showSection('security')}>
                                <span className="menu-icon">🔒</span>
                                <span className="menu-text">Security</span>
                            </div>
                        </div>:
                        <div className="card">
                            <div className={`menu-item ${section=="login"?"active":''}`} onClick={()=>showSection('login')}>
                                <span className="menu-icon">🔑</span>
                                <span>Sign in</span>
                            </div>
                            <div className={`menu-item ${section=="register"?"active":''}`} onClick={()=>showSection('register')}>
                                <span className="menu-icon">🔐</span>
                                <span>Sign Up</span>
                            </div>
                        </div>
                        }
                    </aside>

                    <section className="main-content">
                        {/* Login form */}
                        {section=="login"?<div id="login-section" className="content-section">
                            <div className="card">
                                <h2>Sign In</h2>
                                <div className="form-group">
                                    <label>Mobile Number</label>
                                    <input type="tel" value={formdata.phone} id="phone" maxLength={10} name="phone" onChange={(e)=>handleChange(e)}></input>
                                </div>
                                <div className="form-group">
                                    <label>Password</label>
                                    <input type="password" value={formdata.password} id="password" name="password" onChange={(e)=>handleChange(e)}></input>
                                </div>
                                <button className="btn" onClick={()=>handleLogin()}>Submit</button>
                            </div>
                        </div>:null}

                        {/* Login form */}
                        {section=="register"?<div id="register-section" className="content-section">
                            <div className="card">
                                <h2>Sign Up</h2>
                                <div className="row">
                                    <div className="form-group">
                                        <label>First Name</label>
                                        <input type="text" value={formdata.first_name} id="first_name" name="first_name" onChange={(e)=>handleChange(e)}></input>
                                    </div>
                                    <div className="form-group">
                                        <label>Last Name</label>
                                        <input type="text" value={formdata.last_name} id="last_name" name="last_name" onChange={(e)=>handleChange(e)}></input>
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Email Address</label>
                                    <div className="verify-group">
                                        <input type="email" value={formdata.email} id="email" name="email" onChange={(e)=>handleChange(e)} disabled={verified.email}></input>
                                        {otpReady.email?<input type="number" value={otp} onChange={(e)=>setOtp(e.target.value)}></input>:<button className="btn" onClick={()=>verifyOtp('request')}>Verify</button>}
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Phone Number</label>
                                    <div className="verify-group">
                                        <input type="tel" value={formdata.phone} id="phone" maxLength={10} name="phone" onChange={(e)=>handleChange(e)}></input>
                                        {/* {otpReady.mobile?<input type="number" value={otp} onChange={(e)=>setOtp(e.target.value)}></input>:<button className="btn">Verify</button>} */}
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Password</label>
                                    <input type="password" value={formdata.password} id="password" name="password" onChange={(e)=>handleChange(e)}></input>
                                </div>
                                <button className="btn" onClick={()=>handleSubmit()} disabled={!verified.email}>Submit</button>
                            </div>
                        </div>:null}

                        {/* Profile Information Section */}
                        {section=="profile"?<div id="profile-section" className="content-section">
                            <div className="card">
                                <h2>Personal Information</h2>
                                <div className="form-group">
                                    <label>Full Name</label>
                                    <input type="text" value={(user?.first_name || '') +" "+(user?.last_name || '')} id="fullName" name="fullName" onChange={(e)=>handleChange(e)}></input>
                                </div>
                                <div className="form-group">
                                    <label>Email Address</label>
                                    <input type="email" value={user?.email || ''} id="email" name="email" onChange={(e)=>handleChange(e)}></input>
                                </div>
                                <div className="form-group">
                                    <label>Phone Number</label>
                                    <input type="tel" value={user?.phone || ''} id="phone" maxLength={10} name="phone" onChange={(e)=>handleChange(e)}></input>
                                </div>
                                <div className="profile-actions">
                                    <button className="btn" onClick={()=>saveProfile()}>Save Changes</button>
                                    <button className="btn secondary-btn" onClick={()=>dispatch(logout())}>Logout</button>
                                </div>
                            </div>
                        </div>:null}

                        {/* // Order History Section  */}
                        {section=="orders"?<div id="orders-section" className="content-section">
                            <div className="card">
                                <h2>Recent Orders</h2>
                                {orders?.length && orders.map((order:any,ind:number)=>{
                                    return(
                                        <a href="#" className="order-item" key={ind} onClick={()=>setSummaryOrder(order)}>
                                            <div className="order-details">
                                                <h3>Order {order.order_id} • ₹{order.total_amount}</h3>
                                                {order.items.map((item:any,inda:number)=>{
                                                    return(
                                                        <p key={inda}>{item.name} • ₹{item.price}</p>
                                                    )
                                                })}
                                                <p>Ordered on {new Date(order.order_date).toDateString()}</p>
                                            </div>
                                            <div className={"order-status status-"+order.status}>{order.status}</div>
                                        </a>
                                    )
                                }) || <p className="text-center">No orders</p>}
                            </div>
                        </div>:null}

                        {/* // <!-- Addresses Section --> */}
                        {section=="addresses"?<div id="addresses-section" className="content-section">
                            <div className="card">
                                {addresses.length? addresses.map((add:any,ind:number)=>{
                                    return(
                                        <div className="address-item" key={ind}>
                                            <div className="address-details">
                                                <h3>{add.type}</h3>
                                                <p>{add.address}</p>
                                            </div>
                                            <button className="close-btn" onClick={()=>deleteAddress(ind)}>
                                                <svg width="24" height="24" viewBox="0 0 24 24" role="img" aria-label="Close" xmlns="http://www.w3.org/2000/svg" focusable="false">
                                                    <title>Delete</title>
                                                    <path d="M4 6 L20 6 M6 6 L7 20 M7 20 L17 20 M17 20 L18 6 M10 5 L14 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                                                    <path d="M10 5 L14 5" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                                                    <path d="M10 10 L10 16 M14 10 L14 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                                                </svg>
                                            </button>
                                        </div>
                                    )
                                }) : null}
                                <button className="btn" onClick={()=>setAddressPop(true)} style={{marginTop: "1rem"}}>Add New Address</button>
                            </div>
                        </div>:null}

                        {/* // <!-- Preferences Section --> */}
                        {section=="preferences"?<div id="preferences-section" className="content-section">
                            <div className="card">
                                <h2>Communication Preferences</h2>
                                <div className="preference-item">
                                    <div>
                                        <h3>Email Notifications</h3>
                                        <p>Receive updates about orders and promotions</p>
                                    </div>
                                    <label htmlFor="email-notifications" className="toggle-label">
                                        <input type="checkbox" name="email-notifications" id="email-notifications" className="toggle" onChange={(e)=>togglePreference(e)}></input>
                                        <span className="handle"></span>
                                    </label>
                                </div>
                                <div className="preference-item">
                                    <div>
                                        <h3>SMS Updates</h3>
                                        <p>Get shipping notifications via text</p>
                                    </div>
                                    <label htmlFor="sms-updates" className="toggle-label">
                                        <input type="checkbox" name="sms-updates" id="sms-updates" className="toggle" onChange={(e)=>togglePreference(e)}></input>
                                        <span className="handle"></span>
                                    </label>
                                </div>
                                <div className="preference-item">
                                    <div>
                                        <h3>Style Recommendations</h3>
                                        <p>Personalized product suggestions</p>
                                    </div>
                                    <label htmlFor="style-recommendations" className="toggle-label">
                                        <input type="checkbox" name="style-recommendations" id="style-recommendations" className="toggle" onChange={(e)=>togglePreference(e)}></input>
                                        <span className="handle"></span>
                                    </label>
                                </div>
                                <div className="preference-item">
                                    <div>
                                        <h3>Sale Alerts</h3>
                                        <p>Early access to sales and exclusive offers</p>
                                    </div>
                                    <label htmlFor="sale-alerts" className="toggle-label">
                                        <input type="checkbox" name="sale-alerts" id="sale-alerts" className="toggle" onChange={(e)=>togglePreference(e)}></input>
                                        <span className="handle"></span>
                                    </label>
                                </div>
                            </div>
                        </div>:null}

                        {/* // <!-- Security Section --> */}
                        {section=="security"?<div id="security-section" className="content-section">
                            <div className="card">
                                <h2>Security Settings</h2>
                                <div className="form-group">
                                    <label>Current Password</label>
                                    <input type="password" value={currPass} onChange={(e)=>setCurrPass(e.target.value)} placeholder="Enter current password"></input>
                                </div>
                                <div className="form-group">
                                    <label>New Password</label>
                                    <input type="password" value={newPass} onChange={(e)=>setNewPass(e.target.value)} placeholder="Enter new password"></input>
                                </div>
                                <div className="form-group">
                                    <label>Confirm New Password</label>
                                    <input type="password" value={newPassAgain} onChange={(e)=>setNewPassAgain(e.target.value)} placeholder="Confirm new password"></input>
                                </div>
                                <button className="btn" onClick={()=>changePassword()}>Change Password</button>
                                
                                <div style={{marginTop: "2rem", paddingTop: "2rem", borderTop: "1px solid #f5f5f5"}}>
                                    <h3 style={{marginBottom: "1rem"}}>Two-Factor Authentication</h3>
                                    <p style={{color: "#666", marginBottom: "1rem"}}>Add an extra layer of security to your account</p>
                                    <button className="btn-secondary">Enable 2FA</button>
                                </div>
                            </div>
                        </div>:null}
                    </section>
                </div>
            </div>
            {summaryOrder?<OrderDetails order={summaryOrder} setOrder={setSummaryOrder} />:null}
            {addressPop?<NewAddress onAddress={[newAddress,setNewAddress,setAddressPop]}/>:null}
        </main>
        </>
    );
}