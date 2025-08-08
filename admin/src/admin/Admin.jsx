import { Route, Routes, useNavigate } from "react-router"
import { AdminSidebar } from "../components/AdminSidebar"
import AdminDashboard from "./AdminDashboard"
import { AdminProductList } from "./AdminProductList"
import { AdminUserList } from "./AdminUserList"
import { AdminOrderList } from "./AdminOrderList"
import { AdminEditUser } from "./AdminEditUser";
import { AdminCreateProduct } from "./AdminCreateProduct"
import AdminEditProduct from "./AdminEditProduct"
import { AdminOrder } from "./AdminOrder"
import AdminCategoryList from "./AdminCategoryList"
import AdminUserCreate from "./AdminUserCreate"
import { useSelector } from "react-redux"
import { useEffect } from "react"
import { supabase } from "../App"


export const Admin = ()=>{
    const user = useSelector(state=>state.user);
    const navigate = useNavigate();

    const checkAuthentication = async()=>{
        if(user.admin_token){
            const res = await supabase.auth.getSession();
            if(res.data.session.user.role!="authenticated"){
                navigate('/profile');
            }
        }else{
            navigate('/profile');
        }
    }
    
    useEffect(()=>{
        checkAuthentication();
    },[]);

    return(
        
        <div className="dashboard-container">
            <AdminSidebar/>
            <div className="main-content">
                <Routes>
                    <Route path='/' element={<AdminDashboard/>}/>
                    <Route path='/dashboard' element={<AdminDashboard/>}/>
                    <Route path='/products' element={<AdminProductList/>}/>
                    <Route path='/product/add' element={<AdminCreateProduct/>}/>
                    <Route path='/product/:id' element={<AdminEditProduct/>}/>
                    <Route path='/users' element={<AdminUserList/>}/>
                    <Route path='/users/edit/:id' element={<AdminEditUser/>}/>
                    <Route path='/user/add' element={<AdminUserCreate/>}/>
                    <Route path='/orderlist' element={<AdminOrderList/>}/>
                    <Route path='/order/:id' element={<AdminOrder/>}/>
                    <Route path='/categories' element={<AdminCategoryList/>}/>
                </Routes>
            </div>
        </div>
    )
}