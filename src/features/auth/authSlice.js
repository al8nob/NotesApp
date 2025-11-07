import { createSlice } from "@reduxjs/toolkit";
import { createAccount, deleteAccount, login } from "./authThunk";

let initialState = {
    status: "idle", // specified for fetching user
    deleteAccountStatus: "idle", // specified for deleting user
    user: JSON.parse(localStorage.getItem("user")) || null,
    error: null
}

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        logout: (state) => {
            state.user = null
            state.status = ""
            state.error = null
            localStorage.removeItem("user")
        }
    },
    extraReducers: (builder) => {
        builder
            // create account
            .addCase(createAccount.pending, (state) => {
                state.status = "loading"
                state.error = null
            })
            .addCase(createAccount.fulfilled, (state) => {
                state.status = "success"
                // we are not storing data to user after register
            })
            .addCase(createAccount.rejected, (state, action) => {
                state.status = "failed"
                state.error = action.payload
            })

            // login user

            .addCase(login.pending, (state) => {
                state.status = "loading"
                state.error = null
            })
            .addCase(login.fulfilled, (state, action) => {
                state.status = "success"
                state.user = action.payload.data
                localStorage.setItem("user", JSON.stringify(action.payload.data))
                console.log(action.payload.message)
            })
            .addCase(login.rejected, (state, action) => {
                state.status = "failed"
                state.error = action.payload
            })

            // delete account
            .addCase(deleteAccount.pending, (state) => {
                state.deleteAccountStatus = "loading"
                state.error = null
            })
            .addCase(deleteAccount.fulfilled, (state) => {
                state.deleteAccountStatus = "success"
                state.user = null
                localStorage.removeItem("user")
            })
            .addCase(deleteAccount.rejected, (state, action) => {
                state.deleteAccountStatus = "failed"
                state.error = action.payload
            })
    }
})

export const { logout } = authSlice.actions
export default authSlice.reducer