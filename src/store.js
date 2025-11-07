import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./features/auth/authSlice"
import notesReducer from "./features/categories/notesSlice"
import sidebarReducer from "./features/sidebar/sidebarSlice"
import networkReducer from "./networkSlice"
import { errorMiddleware, successMiddleware } from "./Middleware";




export const store = configureStore({
  reducer: {
    network: networkReducer,
    auth: authReducer,
    sidebar: sidebarReducer,
    notes: notesReducer
  },
  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware().concat(
      [
        errorMiddleware,
        successMiddleware
      ]
    )
  }

});

store.subscribe(() => {
  const state = store.getState()
  // whenever notes changes will update it in the localStorage
  localStorage.setItem("notes", JSON.stringify(state.notes.notes))
})