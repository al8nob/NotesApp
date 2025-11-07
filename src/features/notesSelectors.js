import { createSelector } from "@reduxjs/toolkit";

// returning notes depends on the subPage category
export const selectFilteredNotes = (category) =>
    createSelector(
        [(state) => state.notes.notes],
        (notes) => {
            if (category === undefined) return [...notes]
            return notes.filter(note => note.category === category)
        }
    )

export const selectNotesNumByCategory = createSelector(
    [state => state.notes.notes],
    (notes) => ({
        general: notes.length,
        life: notes.filter(note => note.category === "life").length,
        business: notes.filter(note => note.category === "business").length,
        personal: notes.filter(note => note.category === "personal").length,
    })
)