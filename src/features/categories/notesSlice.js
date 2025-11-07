import { createSlice } from "@reduxjs/toolkit";
import { fetchNotes, addNote, fetchSelectedNote, removeNote, updateCurrentNote } from "./notesThunk";

const initialState = {
    notes: JSON.parse(localStorage.getItem("notes")) || [],
    selectedNote: JSON.parse(localStorage.getItem("selectedNote")) || null,
    filteredNotes: [],
    searchVal: {
        value: "", // filtering notes through (searchVal.value) user's typing
        category: "" // filtering notes through (searchVal.category) current user's category
    },
    status: "idle", // general status such as (fetching all notes, etc...)
    addNoteStatus: "idle", // status for adding note
    updateNoteStatus: "idle", // status for updating note
    removeNoteStatus: "idle", // status for removing note
    contentPanelStatus: "idle", // status for fetching the selected note
}

const notesSlice = createSlice({
    name: "notes",
    initialState,
    reducers: {
        closeNote: (state) => {
            state.contentPanelStatus = "idle"
            state.selectedNote = null
            localStorage.removeItem("selectedNote")
        },
        updateSearchVal: (state, action) => {
            state.searchVal = {
                ...state.searchVal,
                value: action.payload.value,
                category: action.payload.category
            }

            if (state.searchVal.value) {

                if (action.payload.category === "General") {
                    state.filteredNotes = state.notes.filter((note) => {
                        return note.title.toLowerCase().includes(action.payload.value.toLowerCase())
                    })
                } else {
                    state.filteredNotes = state.notes.filter((note) => {
                        return note.title.toLowerCase().includes(action.payload.value.toLowerCase()) && note.category.toLowerCase() === action.payload.category.toLowerCase()
                    })
                }

            } else {
                state.filteredNotes = []
            }
        }
    },
    extraReducers: (builder) => {
        builder
            // fetching all notes
            .addCase(fetchNotes.pending, (state) => {
                state.status = "loading"
                state.error = null
            })
            .addCase(fetchNotes.fulfilled, (state, action) => {
                state.status = "success"
                state.notes = action.payload.sort((a, b) => b.id - a.id)
                localStorage.setItem("notes", JSON.stringify(action.payload))
            })
            .addCase(fetchNotes.rejected, (state, action) => {
                state.status = "failed"
                state.error = action.payload
            })

            // add new note
            .addCase(addNote.pending, (state) => {
                state.addNoteStatus = "loading"
                state.error = null
            })
            .addCase(addNote.fulfilled, (state, action) => {
                state.addNoteStatus = "success"
                state.notes.push(action.payload.data)

            })
            .addCase(addNote.rejected, (state, action) => {
                state.addNoteStatus = "failed"
                state.error = action.payload
            })

            // remove note
            .addCase(removeNote.pending, (state) => {
                state.removeNoteStatus = "loading"
                state.error = null
            })
            .addCase(removeNote.fulfilled, (state, action) => {
                state.removeNoteStatus = "success"
                state.notes = state.notes.filter((note) => note.id !== action.payload)
                state.selectedNote = null
                localStorage.setItem("notes", JSON.stringify(state.notes))
                localStorage.removeItem("selectedNote")
            })
            .addCase(removeNote.rejected, (state, action) => {
                state.removeNoteStatus = "failed"
                state.error = action.payload
            })

            // selected note
            .addCase(fetchSelectedNote.pending, (state) => {
                state.contentPanelStatus = "loading"
                state.error = null
            })
            .addCase(fetchSelectedNote.fulfilled, (state, action) => {
                state.contentPanelStatus = "success"
                state.selectedNote = action.payload
                localStorage.setItem("selectedNote", JSON.stringify(action.payload))
            })
            .addCase(fetchSelectedNote.rejected, (state, action) => {
                state.contentPanelStatus = "failed"
                state.error = action.payload
            })

            // update current note
            .addCase(updateCurrentNote.pending, (state) => {
                state.updateNoteStatus = "loading"
                state.error = null
            })
            .addCase(updateCurrentNote.fulfilled, (state, action) => {
                const index = state.notes.findIndex((note) => note.id === action.payload.data.id)

                if (index !== -1) {
                    state.updateNoteStatus = "success"
                    state.notes[index] = action.payload.data
                    state.selectedNote = action.payload.data
                    localStorage.setItem("selectedNote", JSON.stringify(action.payload.data))
                }

            })
            .addCase(updateCurrentNote.rejected, (state, action) => {
                state.updateNoteStatus = "failed"
                state.error = action.payload
            })
    }
})

export const { closeNote, updateSearchVal } = notesSlice.actions
export default notesSlice.reducer