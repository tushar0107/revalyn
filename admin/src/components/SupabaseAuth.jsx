import { useState } from "react";
import {createClient} from '@supabase/supabase-js';
import { supabase_anon_key, supabase_url } from '../App';
import { useNavigate } from "react-router";
import { setAdminToken } from "../context/userSlice";
import { useDispatch } from "react-redux";


const SupabaseAuth = ()=>{
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');
    const [isLoading,setIsLoading] = useState(false);
    const supabase = createClient(supabase_url,supabase_anon_key);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleAuth = async()=>{
        setIsLoading(true);
        const {data,error} = await supabase.auth.signInWithPassword({
            email: email, password: password
        });

        if(error){
            console.log(error);
            alert(error.message);
            setIsLoading(false);
            return;
        }
        console.log({data});
        if(data.user.aud=="authenticated"){
            dispatch(setAdminToken({access_token:data.session.access_token}));
            localStorage.setItem("session",JSON.stringify(data.session));
            setIsLoading(false);
            navigate("/admin/dashboard");
        }
        alert("Logged in Successfully");
    }

    return(

        <div className="auth-popup-container">
            <div className="popup-modal">
                <h2>Supabase Authentication</h2>
                <form>
                    <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email"></input>
                    <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password"></input>
                    <button type="button" className="btn primary-btn" onClick={handleAuth} disabled={isLoading}>Login</button>
                </form>
            </div>
        </div>
    );
}

export default SupabaseAuth;