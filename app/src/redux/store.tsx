import userReducer from '../redux/UserSlice';
import { configureStore } from '@reduxjs/toolkit';

const store:any = configureStore({
    reducer:{
        user:userReducer
    }
});

export default store;