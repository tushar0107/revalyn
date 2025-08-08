import axios from "axios";
import { apiUrl, AppContext } from "../App";
import { useSelector } from "react-redux";
import { useContext, useEffect, useState } from "react";


export const LikeBtn = ({product})=>{
    const {user,token} = useSelector(state=>state.user);
    const {setLoading} = useContext(AppContext);
    const [liked,setLiked] = useState(false);

    //Add to cart button
    function likeProduct(e){
        e.preventDefault();
        setLoading(true);
        if(liked){
            axios.post(apiUrl+'/wishlist/remove',{user_id:user.id,product_id:product.id},{'headers':{"Authorization":token}}).then((res)=>{
                setLiked(false);
            }).catch(error=>{
                console.log(error);
            }).finally(()=>{
                setLoading(false);
            });
        }else{
            axios.post(apiUrl+'/wishlist/add',{user_id:user.id,product_id:product.id},{'headers':{"Authorization":token}}).then((res)=>{
                setLiked(true);
            }).catch(error=>{
                console.log(error);
            }).finally(()=>{
                setLoading(false);
            });
        }
    }

    return (
        <a href="?" onClick={(e)=>{likeProduct(e)}}>
            {liked?<img src="/images/heart-like.png" alt=""></img>:<img src="/images/heart.png" alt=""></img>}
        </a>
    );

}

export const ShareBtn = ()=>{

    const sharePop = ()=>{}

    return(
        <div onClick={sharePop}>
            <img src="/images/share.png" alt=""></img>
        </div>
    )
}

export const AddToCartBtn = ({product})=>{
    const {user,token} = useSelector(state=>state.user);
    const {setLoading} = useContext(AppContext);
    let quantity = 1;

    useEffect(()=>{
        console.log(user);
    },[]);
    //Add to cart button
    function addToCart(){
            setLoading(true);
        axios.post(apiUrl+'/cart/add',{user_id:user.id,product_id:product.id,quantity:quantity},{'headers':{"Authorization":token}}).then((res)=>{
            console.log(res.data);
        }).catch(error=>{
            console.log(error);
        }).finally(()=>{
            setLoading(false);
        });
    }

    return (
        <button className="border-btn add-to-cart" onClick={addToCart}>Add to Cart</button>
    );

}