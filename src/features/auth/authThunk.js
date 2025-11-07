import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const api = "https://68d137e9e6c0cbeb39a3f6da.mockapi.io/api/users"

// create new account
export const createAccount = createAsyncThunk(
    "auth/createAccount",
    async (newUserData, thunkAPI) => {
        try {
            const fetchAllUsers = await axios.get(api)
            const existingUser = fetchAllUsers.data.find((user) => user.email === newUserData.email)

            if (existingUser) {
                return thunkAPI.rejectWithValue("This email address already exists., authThunk")
            } else {
                const response = await axios.post(api, newUserData)
                return { data: response.data, message: "Account has been created successfully." }
            }

        } catch (err) {
            console.log(err)
            return thunkAPI.rejectWithValue("Something went wrong, authThunk register")
        }
    }
)

// login user
export const login = createAsyncThunk(
    "auth/login", async ({ email, password }, thunkAPI) => {
        try {

            const response = await axios.get(api, {
                params: {
                    email: email
                }
            })

            const users = response.data

            if (users.length === 0) {
                return thunkAPI.rejectWithValue("Not found")
            }

            const user = users[0]

            if (user.email !== email || user.password !== password) {
                return thunkAPI.rejectWithValue("Wrong email or password")
            }

            return { data: user, message: "Logged in successfully" }

        } catch (err) {
            console.log(err)
            return thunkAPI.rejectWithValue("Something went wrong, authThunk login")
        }
    }
)

// delete user
export const deleteAccount = createAsyncThunk(
    "auth/deleteAccount",
    async (id, thunkAPI) => {
        try {

            await axios.delete(`${api}/${id}`)
            return id

        } catch (err) {
            console.log(err, "authThunk - deleteAccount")
            return thunkAPI.rejectWithValue("Something went wrong, try again later.")
        }
    }
)