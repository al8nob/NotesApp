import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const api = "https://68d137e9e6c0cbeb39a3f6da.mockapi.io/api/notes"

export const fetchNotes = createAsyncThunk(
    "notes/fetchNotes", async (_, thunkAPI) => {
        try {
            const res = await axios.get(api)

            return res.data

        } catch (err) {
            console.log(err)
            return thunkAPI.rejectWithValue(err.message, " fetchNotes thunk")
        }
    }
)

export const addNote = createAsyncThunk(
    "notes/addNote", async (noteDetails, thunkAPI) => {
        try {
            const res = await axios.post(api, noteDetails).then((response) => {
                return response.data
            }).catch((err) => {
                console.log(err, "addNote thunk")
                return thunkAPI.rejectWithValue(err.message, " addNote thunk")
            })

            return { data: res, message: "Note has been created." }
        } catch (err) {
            console.log(err)
            return thunkAPI.rejectWithValue(err.message, " addNote thunk")
        }
    }
)

export const updateCurrentNote = createAsyncThunk(
    "notes/updateCurrentNote", async ({ noteId, noteDetails }, thunkAPI) => {
        try {
            const res = await axios.put(`${api}/${noteId}`, noteDetails)
            return { data: res.data, message: "Note has been updated." }

        } catch (err) {
            console.log(err)
            return thunkAPI.rejectWithValue(err.message, " updateCurrentNote thunk")
        }
    }
)

export const removeNote = createAsyncThunk(
    "notes/removeNote", async (noteId, thunkAPI) => {
        try {
            await axios.delete(`${api}/${noteId}`)
            return noteId
        } catch (err) {
            console.log(err)
            return thunkAPI.rejectWithValue(err.message, " removeNote thunk")
        }
    }
)

export const fetchSelectedNote = createAsyncThunk(
    "notes/fetchSelectedNote", async (noteId, thunkAPI) => {
        try {
            const res = await axios.get(`${api}/${noteId}`)
            return res.data
        } catch (err) {
            console.log(err)
            return thunkAPI.rejectWithValue(err.message, " fetchSelectedNote thunk")
        }
    }
)