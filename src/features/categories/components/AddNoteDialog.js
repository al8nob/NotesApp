import React, { useState } from 'react'
import "./AddNoteDialog.css"
import { Col, Row, Spinner } from 'react-bootstrap'
import { InputText } from 'primereact/inputtext'
import { InputTextarea } from "primereact/inputtextarea";
import { Button } from 'primereact/button'
import { Dropdown } from 'primereact/dropdown'
import { useDispatch, useSelector } from 'react-redux';
import { addNote } from '../notesThunk';
import { msgAlertError } from '../../../Middleware';

const AddNoteDialog = ({ hideDialog }) => {
    const [noteDetails, setNoteDetails] = useState({
        title: "",
        content: "",
        category: "",
        date: "10/15/2025"
    })

    const { addNoteStatus } = useSelector(state => state.notes)
    const { isOnline } = useSelector(state => state.network)
    const dispatch = useDispatch()

    const categories = [
        'general',
        'life',
        'business',
        'personal'
    ];

    const handleAddNote = (note, e) => {
        if (!isOnline) {
            msgAlertError("Network Error, Check your connection")
        } else {
            let noteData = Object.values(noteDetails)

            if (
                noteData.includes(undefined) ||
                noteData.includes(null) ||
                noteData.includes("")
            ) {
                msgAlertError("Please fill out all the fields")
            } else {
                dispatch(addNote(note)).then(() => hideDialog(e))
            }
        }
    }


    return (
        <>
            <div className="dialogContainer">
                <h1 className="dialogHeading">Note Details</h1>
                <Row className="dialogRow">
                    <Col className="dialogInputsCol">
                        <InputText
                            className="w-100"
                            type="text"
                            value={noteDetails.title}
                            onChange={(e) => setNoteDetails({
                                ...noteDetails,
                                title: e.target.value
                            })}
                            placeholder="Note Title" />

                        <InputTextarea
                            autoResize
                            value={noteDetails.content}
                            onChange={(e) => setNoteDetails({
                                ...noteDetails,
                                content: e.target.value
                            })}
                            className="w-100"
                            placeholder='Note Content'
                        />

                        <Dropdown
                            value={noteDetails.category}
                            onChange={(e) => setNoteDetails({
                                ...noteDetails,
                                category: e.value
                            })}
                            options={categories}
                            optionLabel="name"
                            placeholder="Select a Category"
                            className="catDropDown w-100" />
                    </Col>

                    <Col className="dialogActionsCol">
                        {addNoteStatus === "loading" ? (
                            <Button
                                onClick={(e) => {
                                    handleAddNote(noteDetails, e)
                                }}
                                className="mt-3 w-100"
                                label={<Spinner
                                    as="span"
                                    animation="border"
                                    size="sm"
                                    role="status"
                                    aria-hidden="true"
                                />}
                            />
                        ) : (
                            <Button
                                onClick={(e) => {
                                    handleAddNote(noteDetails, e)
                                }}
                                className="mt-3 w-100"
                                label="ADD NOTE"
                                icon="pi pi-plus"
                                iconPos="left" />
                        )}
                        <Button
                            onClick={(e) => hideDialog(e)}
                            className="w-100"
                            label="Cancel"
                            severity="danger"
                            icon="pi pi-times"
                            iconPos="left" />
                    </Col>
                </Row>
            </div>
        </>
    )
}

export default React.memo(AddNoteDialog)