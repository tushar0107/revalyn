import axios from "axios";
import { useSelector } from "react-redux";

const api = axios.create({
    baseURL: import.meta.env.VITE_APIURL,
});
api.interceptors.request.use((config,token)=>{
    if(token){
        config.headers.Authorization = user.token;
    }
    return config;
},
(error)=>{
    Promise.reject(error);
});


export default api;