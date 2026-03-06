import { createSlice } from "@reduxjs/toolkit";



const saved =JSON.parse(localStorage.getItem("user"));

const initialState = {
    users: [],
    currentUser:saved || null,
    isAuthenticated:saved ? true: false
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {

        registerUser: (state, action) => {
            state.users.push(action.payload);
        },


        loginUser: (state, action) => {
            
            const user = state.users.find(
                (u) =>
                    u.email === action.payload.email &&
                    u.password === action.payload.password
            );
            if (user) {
                state.isAuthenticated = true;
                localStorage.setItem('user',JSON.stringify(user));
                state.currentUser = user;
                alert("Successfully Login")
            }
            else {
                alert("invalid credentials");
            }
        },

        logoutUser: (state, action) => {
            state.currentUser = null;
            state.isAuthenticated = false;
            localStorage.removeItem("user")
        }
    }
});

export const { registerUser, loginUser, logoutUser } = authSlice.actions;

export default authSlice.reducer;