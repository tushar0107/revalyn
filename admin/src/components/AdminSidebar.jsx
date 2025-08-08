import { useState } from "react";
import { Link, useLocation } from "react-router";


    const menuItems = [
      { label: 'Dashboard', path: '/admin/dashboard', key: 'dashboard', img:'/images/admin/dashboard.png'},
      { label: 'Users', path: '/admin/users', key: 'users', img:'/images/admin/users.png'},
      { label: 'Products', path: '/admin/products', key: 'products', img:'/images/admin/products.png'},
      { label: 'Orders', path: '/admin/orderlist', key: 'orders', img:'/images/admin/orders.png'},
      { label: 'Categories', path: '/admin/categories', key: 'categories', img:'/images/admin/category.png'},
      { label: 'Wishlist', path: '/admin/wishlist', key: 'wishlist', img:'/images/admin/wishlist.png'},
      { label: 'Cart', path: '/admin/cart', key: 'cart', img:'/images/admin/shopping-cart.png'},
    ];
export const AdminSidebar = ()=>{
    const location = useLocation();
    const [sidebarOpen,setSidebarOpen] = useState(false);

    return(
         <aside className={`sidebar ${!sidebarOpen?'menu-closed':''}`} style={{width:sidebarOpen?"270px":"60px"}}>
            <button id="sidebar-toggle-btn" onClick={()=>{setSidebarOpen(!sidebarOpen)}}>
                <span className="arrow-head"></span><span className="arrow-bar"></span>
            </button>
            <ul className="menu">
            {menuItems.map((item) => (
                <li key={item.key}>
                    <Link to={item.path} className={`menu-item ${location.pathname === item.path ? 'active' : ''}`}>
                        <img src={item.img} alt="" /><span className="hide-on-small-screen">{item.label}</span>
                    </Link>
                </li>
            ))}
            </ul>
        </aside>
    );
}