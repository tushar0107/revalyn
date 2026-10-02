import { createSlice } from "@reduxjs/toolkit";

const UserSlice = createSlice({
    name: 'user',
    initialState: {
        user: null,
        token: '',
        isAuthenticated: false,
        access_token:"",
        refresh_token:"",
    },
    reducers:{
        login(state,action){
            state.user = action.payload.user;
            state.token = action.payload.token;
            state.access_token = action.payload.access_token;
            state.refresh_token = action.payload.refresh_token;
            state.isAuthenticated = true;
        },
        logout(state){
            localStorage.removeItem('session');
            state.isAuthenticated = false;
            state.user = null;
            state.token = '';
            window.location.href = "/";
        },
        setAdminToken(state,action){
            state.access_token = action.payload.access_token;
        }
    }
});

export const {login, logout, setAdminToken} = UserSlice.actions;
export default UserSlice.reducer;