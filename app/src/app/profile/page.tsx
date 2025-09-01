'use client';
import { apiurl } from "@/components/Utilities";
import { login } from "@/redux/UserSlice";
import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import './profile.css';


export default function Profile(){
    const {user,isAuthenticated,} = useSelector((state:any)=>state.user);
    const dispatch = useDispatch();
    const [page,setPage] = useState('login');
    const [loading,setLoading] = useState(false);
    // const {setLoading} = useContext(AppContext);
    const [passShow,setPassShow] = useState(false);
    const [formdata,setFormdata] = useState({
        first_name: '',
        last_name:'',
        phone: '',
        email: '',
        password: '',
        conf_password: ''
    });
    const [section,showSection] = useState('profile');

    const [messages,setMessages] = useState('');

    useEffect(()=>{
        console.log(user);
    },[]);

    const handleChange = (e:any)=>{
        if(e.target.name=="fullName"){
            let name = e.target.value.split(' ');
            if(name.length > 1){
                setFormdata({...formdata,first_name:name[0],last_name:name.splice(1).join(' ')});
            }else{
                setFormdata({...formdata,first_name:name[0],last_name:''});
            }
        }else{
            setFormdata({...formdata,[e.target.name]:e.target.value});
        }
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
            }
        }catch{(error:any)=>{
            console.log(error.response.data);
        }}finally{()=>{
            setLoading(false);
        }}
    }

    const handleSubmit = async()=>{
        setLoading(true);
        axios.post(apiurl+'/user/register',formdata).then((res)=>{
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

    const saveProfile = ()=>{
        console.log(formdata);
    }

    const togglePreference = (ele:any)=>{}

    const changePassword = ()=>{}

    return (
                <>
                    <main className="profile-section">
                        <div className="container">
                            <div className="profile-header">
                                <div className="profile-avatar" onClick={()=>{}}>
                                    <span>{formdata.first_name[0]+formdata.last_name[0]}</span>
                                </div>
                                <div className="profile-info">
                                    <h1>{formdata.first_name +" "+formdata.last_name}</h1>
                                    <p>Member since March 2023 • VIP Customer</p>
                                </div>
                            </div>

                            <div className="dashboard-grid">
                                <aside className="sidebar">
                                    <div className="card">
                                        <h2>Account Menu</h2>
                                        <div className={`menu-item ${section=="profile"?'active':''}`} onClick={()=>showSection('profile')}>
                                            <span className="menu-icon">👤</span>
                                            <span>Profile Information</span>
                                        </div>
                                        <div className={`menu-item ${section=="orders"?'active':''}`} onClick={()=>showSection('orders')}>
                                            <span className="menu-icon">📦</span>
                                            <span>Order History</span>
                                        </div>
                                        <div className={`menu-item ${section=="cart"?'active':''}`} onClick={()=>showSection('cart')}>
                                            <span className="menu-icon">🛒</span>
                                            <span>Cart</span>
                                        </div>
                                        <div className={`menu-item ${section=="addresses"?'active':''}`} onClick={()=>showSection('addresses')}>
                                            <span className="menu-icon">📍</span>
                                            <span>Addresses</span>
                                        </div>
                                        <div className={`menu-item ${section=="preferences"?'active':''}`} onClick={()=>showSection('preferences')}>
                                            <span className="menu-icon">⚙️</span>
                                            <span>Preferences</span>
                                        </div>
                                        <div className={`menu-item ${section=="security"?'active':''}`} onClick={()=>showSection('security')}>
                                            <span className="menu-icon">🔒</span>
                                            <span>Security</span>
                                        </div>
                                    </div>
                                </aside>

                                <section className="main-content">
                                    {/* Profile Information Section */}
                                    {section=="profile"?<div id="profile-section" className="content-section">
                                        <div className="card">
                                            <h2>Personal Information</h2>
                                            <div className="form-group">
                                                <label>Full Name</label>
                                                <input type="text" value={formdata.first_name +" "+formdata.last_name} id="fullName" name="fullName" onChange={(e)=>handleChange(e)}></input>
                                            </div>
                                            <div className="form-group">
                                                <label>Email Address</label>
                                                <input type="email" value={formdata.email} id="email" name="email" onChange={(e)=>handleChange(e)}></input>
                                            </div>
                                            <div className="form-group">
                                                <label>Phone Number</label>
                                                <input type="tel" value={formdata.phone} id="phone" maxLength={10} name="phone" onChange={(e)=>handleChange(e)}></input>
                                            </div>
                                            <button className="btn" onClick={()=>saveProfile()}>Save Changes</button>
                                        </div>
                                    </div>:null}

                                    {/* // Order History Section  */}
                                    {section=="orders"?<div id="orders-section" className="content-section">
                                        <div className="card">
                                            <h2>Recent Orders</h2>
                                            <div className="order-item">
                                                <div className="order-details">
                                                    <h3>Order #LX-2024-001</h3>
                                                    <p>Silk Midi Dress, Cashmere Scarf • $450.00</p>
                                                    <p>Ordered on August 20, 2025</p>
                                                </div>
                                                <div className="order-status status-delivered">Delivered</div>
                                            </div>
                                            <div className="order-item">
                                                <div className="order-details">
                                                    <h3>Order #LX-2024-002</h3>
                                                    <p>Wool Coat, Leather Boots • $680.00</p>
                                                    <p>Ordered on August 15, 2025</p>
                                                </div>
                                                <div className="order-status status-shipped">Shipped</div>
                                            </div>
                                            <div className="order-item">
                                                <div className="order-details">
                                                    <h3>Order #LX-2024-003</h3>
                                                    <p>Summer Collection Bundle • $320.00</p>
                                                    <p>Ordered on August 10, 2025</p>
                                                </div>
                                                <div className="order-status status-processing">Processing</div>
                                            </div>
                                        </div>
                                    </div>:null}

                                    {/* // <!-- Addresses Section --> */}
                                    {section=="addresses"?<div id="addresses-section" className="content-section">
                                        <div className="card">
                                            <h2>Shipping Addresses</h2>
                                            <div className="order-item">
                                                <div className="order-details">
                                                    <h3>Home Address</h3>
                                                    <p>123 Fashion Street, Style District</p>
                                                    <p>New York, NY 10001, United States</p>
                                                </div>
                                                <div>
                                                    <button className="btn-secondary">Edit</button>
                                                </div>
                                            </div>
                                            <div className="order-item">
                                                <div className="order-details">
                                                    <h3>Work Address</h3>
                                                    <p>456 Business Ave, Corporate Plaza</p>
                                                    <p>New York, NY 10020, United States</p>
                                                </div>
                                                <div>
                                                    <button className="btn-secondary">Edit</button>
                                                </div>
                                            </div>
                                            <button className="btn" style={{marginTop: "1rem"}}>Add New Address</button>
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
                                                    <input type="checkbox" name="email-notifications" id="email-notifications" className="toggle active" onChange={(e)=>togglePreference(e)}></input>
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
                                                    <input type="checkbox" name="style-recommendations" id="style-recommendations" className="toggle active" onChange={(e)=>togglePreference(e)}></input>
                                                    <span className="handle"></span>
                                                </label>
                                            </div>
                                            <div className="preference-item">
                                                <div>
                                                    <h3>Sale Alerts</h3>
                                                    <p>Early access to sales and exclusive offers</p>
                                                </div>
                                                <label htmlFor="sale-alerts" className="toggle-label">
                                                    <input type="checkbox" name="sale-alerts" id="sale-alerts" className="toggle active" onChange={(e)=>togglePreference(e)}></input>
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
                                                <input type="password" placeholder="Enter current password"></input>
                                            </div>
                                            <div className="form-group">
                                                <label>New Password</label>
                                                <input type="password" placeholder="Enter new password"></input>
                                            </div>
                                            <div className="form-group">
                                                <label>Confirm New Password</label>
                                                <input type="password" placeholder="Confirm new password"></input>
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
                    </main>
                </>
            );
    if(page==='login'){
        if (isAuthenticated){
            
        }else{
            return(
                <div id="login-modal">
                    <h3>Login</h3>
                    <div id="form">
                        <input type="number" name="phone" placeholder="Enter mobile" value={formdata.phone} onChange={(e)=>handleChange(e)} required></input>
                        <div className="password-toggle">
                            <input type={passShow?"text":"password"} name="password" id="password" value={formdata.password} onChange={(e)=>handleChange(e)} className="password input" placeholder="Enter Password" required></input>
                            <button type="button" className="icon-img view" onClick={()=>()=>setPassShow(!passShow)}><img src={`/images/${passShow?'hide':'view'}.png`} alt="" id="pass-eye"></img></button>
                        </div>
                        <button type="submit" className="btn submit primary-btn" onClick={()=>()=>handleLogin()}>Login</button>
                        <h3>OR</h3>
                        <button type="button" className="sign-up-btn btn primary-btn" id="sign-up-show" onClick={()=>()=>setPage('register')}>Sign Up</button>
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
                        <button type="button" className="icon-img view" onClick={()=>()=>setPassShow(!passShow)}><img src={`/images/${passShow?'hide':'view'}.png`} alt="" id="pass-eye"></img></button>
                    </label>
                    <small id="err-text">Passwords doesn't match</small>
                    <label htmlFor="password" className="password-toggle">
                        <input type={passShow?"text":"password"} name="conf_password" id="reg-conf-password" value={formdata.conf_password} onChange={(e)=>handleChange(e)} className="password input" onKeyUp={()=>checkpass()} placeholder="Confirm Password" required></input>
                        <button type="button" className="icon-img view" onClick={()=>()=>setPassShow(!passShow)}><img src={`/images/${passShow?'hide':'view'}.png`} alt="" id="pass-eye"></img></button> 
                    </label>
                    <button type="submit" id="submit-btn" className="submit btn primary-btn" onClick={()=>handleSubmit}>Submit</button>
                    <h3>OR</h3>
                    <button type="button" id="login-show" className="btn primary-btn" onClick={()=>()=>setPage('login')}>Login</button>
                </div>
            </div>
        );
    }
}