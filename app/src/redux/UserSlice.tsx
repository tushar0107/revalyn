import { Message, UserState } from "@/components/types";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";



const initialState:UserState = {
    user: null,
    token: '',
    isAuthenticated: false,
    cart: [],
    loading: false,
    messages: []
}

function saveData(data:UserState){
    localStorage.setItem('userData',JSON.stringify(data));
}

const UserSlice = createSlice({
    name: 'user',
    initialState: initialState,
    reducers:{
        login(state,action){
            state.user = action.payload;
            state.token = action.payload.token;
            state.isAuthenticated = true;
            localStorage.setItem('userData',JSON.stringify(action.payload));
        },
        logout(state){
            state.isAuthenticated = false;
            state.user = null;
            state.token = '';
        },
        addToCart(state:UserState,action:PayloadAction<any>){
            const arr = state.cart.filter((ele:any)=>ele.cart_id!=action.payload.cart_id);
            if(arr.length==0){
                state.cart.push(action.payload);
            }
            saveData({...state});
        },
        updateCart(state:UserState,action:PayloadAction<any>){
            state.cart = action.payload;
        },
        setloading(state:UserState,action:PayloadAction<{loading:boolean}>){
            state.loading = action.payload.loading;
        },
        addAddress(state:any,action:PayloadAction<{address:string}>){
            state.addresses = [...state.addresses,action.payload.address];
            return state;
        },
        popMessages(state:UserState){
            state.messages = state.messages.splice(0,-1);
        },
        pushMessages(state:UserState,action:PayloadAction<Message>){
            state.messages = [action.payload,...state.messages];
        }
    }
});

export const {login, logout, addToCart,updateCart, setloading, popMessages, pushMessages} = UserSlice.actions;
export default UserSlice.reducer;