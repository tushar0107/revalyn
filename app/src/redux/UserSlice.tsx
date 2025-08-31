import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const UserSlice = createSlice({
    name: 'user',
    initialState: {
        user: null,
        token: '',
        isAuthenticated: false,
        cart: [],
        loading: false,
        messages: []
    },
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
        addToCart(state:any,action:PayloadAction<any>){
            const arr = state.cart.filter((ele:any)=>ele.cart_id!=action.payload.cart_id);
            if(arr.length==0){
                state.cart.push(action.payload);
            }
            return state
        },
        updateCart(state:any,action:PayloadAction<any>){
            console.log(action);
            state.cart = action.payload;
        },
        setloading(state:any,action:PayloadAction<{loading:boolean}>){
            state.loading = action.payload.loading;
        },
        addMessage(state:any,action:PayloadAction<{type:string,msg:string}>){
            console.log(action.payload);
            let arr = state.messages;
            arr.push({...action.payload});
            state.messages = arr;
        },
        popMessage(state:any){
            let arr = [...state.messages];
            state.messages = arr.shift();
        }
    }
});

export const {login, logout, addToCart,updateCart, setloading,addMessage,popMessage} = UserSlice.actions;
export default UserSlice.reducer;