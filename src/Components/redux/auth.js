import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    token: localStorage.getItem("token") || null,
    email: localStorage.getItem("email") || null,
    isLogin: localStorage.getItem("isLoggedIn") || false
}


const authSlice = createSlice({
    name: "authentication",
    initialState: initialState,
    reducers: {
        login(state, action) {

            localStorage.setItem("token", action.payload.token);
            localStorage.setItem("email", action.payload.email);
            localStorage.setItem("isLogin", true);
            state.token = action.payload.token;
            state.email = action.payload.email;
            state.isLogin = true
        },
        logout(state) {
            state.token = null;
            state.email = null;
            state.isLogin = false
        }
    }
});

export const authActions = authSlice.actions;
export default authSlice.reducer;