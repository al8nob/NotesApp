import React, { useState } from 'react'
import "./CategoryHeader.css"
import { Col, Container, Row } from 'react-bootstrap'
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import { InputText } from "primereact/inputtext";

import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import AddNoteDialog from './AddNoteDialog';
import { updateSearchVal } from '../notesSlice';
import { useDispatch, useSelector } from 'react-redux';
import { msgAlertError } from '../../../Middleware';

const CategoryHeader = ({ catName, catNumNotes }) => {
    // Dialog state
    const [visible, setVisible] = useState(false);
    const { searchVal } = useSelector(state => state.notes)
    const { isOnline } = useSelector(state => state.network)

    const dispatch = useDispatch()

    const handleAddNote = () => {
        if (!isOnline) {
            msgAlertError("Network Error, Check your Connection")
        } else {
            setVisible(true)
        }
    }

    return (
        <Container>
            <Row className="catHeaderRow">
                <Col className="catHeaderNameCol">
                    <h2 className="catName">{catName}</h2>
                </Col>

                <Col className="catHeaderSearch">
                    <span className="catNumNotesText">{catNumNotes} Notes</span>
                    <IconField iconPosition="right">
                        <InputIcon className="pi pi-search"> </InputIcon>
                        <InputText
                            className="searchInput w-100"
                            placeholder="Search Notes..."
                            value={searchVal.value}
                            onChange={(e) => {
                                dispatch(updateSearchVal({
                                    value: e.target.value,
                                    category: catName
                                }))
                            }}
                        />
                    </IconField>

                    <Button
                        onClick={handleAddNote}
                        className="mt-3"
                        label="ADD NOTE"
                        icon="pi pi-plus"
                        iconPos="left" />
                </Col>
            </Row>
            <Dialog
                className="noteDialog"
                visible={visible}
                modal
                onHide={() => { if (!visible) return; setVisible(false); }}
                content={({ hide }) => (
                    <AddNoteDialog hideDialog={hide} />

                )}
            ></Dialog>
        </Container>
    )
}

export default React.memo(CategoryHeader)

