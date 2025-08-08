import { createSlice } from "@reduxjs/toolkit";

const UserSlice = createSlice({
    name: 'user',
    initialState: {
        user: null,
        token: '',
        isAuthenticated: false,
        admin_token:"",
    },
    reducers:{
        login(state,action){
            state.user = action.payload;
            state.token = action.payload.token;
            state.isAuthenticated = true;
            localStorage.setItem('userData',JSON.stringify(action.payload));
        },
        logout(state){
            localStorage.removeItem('userData')
            state.isAuthenticated = false;
            state.user = null;
            state.token = '';
            window.location.href = "/";
        },
        setAdminToken(state,action){
            state.admin_token = action.payload.access_token;
        }
    }
});

export const {login, logout, setAdminToken} = UserSlice.actions;
export default UserSlice.reducer;