import React, { useEffect, useState } from 'react'
import './App.css'
import './admin.css'
import { Header } from './components/utility'
import { Route, Routes, useNavigate } from 'react-router-dom'
import { Home } from './pages/Home'
import { Cart } from './pages/Cart'
import { Profile } from './pages/Profile'
import { Orders } from './pages/Orders'
import { Search } from './pages/Search'
import { Product } from './pages/Product'
import { useDispatch, useSelector } from 'react-redux'
import { login, logout } from './context/userSlice'
import { Checkout } from './pages/Checkout'
import { Admin } from './admin/Admin'
import axios from 'axios';
import {createClient} from '@supabase/supabase-js';

export const AppContext = React.createContext({});

export const apiUrl = import.meta.env.VITE_APIURL;

export const supabase_anon_key = import.meta.env.VITE_ANNONKEY;
export const supabase_url = import.meta.env.VITE_SUPABASEURL;
export const supabase = createClient(supabase_url,supabase_anon_key);

function App() {
  const {token,user} = useSelector((state)=>state.user);
  const [messages,setMessages] = useState([{type:'error',message:'Error message'},{type:'info',message:'info message'}]);
  const [loading,setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  useEffect(()=>{
    const raw_user_data = localStorage.getItem("session");
    if(raw_user_data){
      let user_data = JSON.parse(raw_user_data);
      dispatch(login(user_data));
    }
  },[]);

  useEffect(()=>{    
    if(token){
      axios.post(apiUrl+'/check',{},{'headers':{"Authorization":token}}).then((res)=>{
        if(res.data.status==false){
          dispatch(logout());
          navigate("/");
        }
      });
    }
  },[token]);

  return (
    <AppContext.Provider value={{messages,setMessages,loading,setLoading}}>
      <Header/>
      <Routes>
        {user && user.role == "authenticated" ?
          <Route path='/' element={<Admin/>}/>
        :
          <Route path='/' element={<Profile/>}/>}
        <Route path='/search' element={<Search/>}/>
        <Route path='/product/:id' element={<Product/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/profile' element={<Profile/>}/>
        <Route path='/orders' element={<Orders/>}/>
        <Route path='/checkout' element={<Checkout/>}/>
        <Route path='/admin/*' element={<Admin/>}/>
      </Routes>
      {loading?<div id="loader">
        <div id="loading-message">
          <div id="spinner"></div>
          <span>Loading...</span>
        </div>
      </div>:null}
    </AppContext.Provider>
  )
}

export default App;
