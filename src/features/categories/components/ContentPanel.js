import React, { useEffect, useState } from 'react'
import "./ContentPanel.css"
import { useDispatch, useSelector } from 'react-redux'
import { Sidebar } from 'primereact/sidebar'
import { Col, Row, Spinner } from 'react-bootstrap'
import { Button } from 'primereact/button'
import { ScrollPanel } from 'primereact/scrollpanel';
import { InputText } from "primereact/inputtext";
import { Dropdown } from 'primereact/dropdown';
import { closeNote } from '../notesSlice'
import { removeNote, updateCurrentNote } from '../notesThunk'
import DOMPurify from "dompurify";
import { Editor } from 'primereact/editor';
import { msgAlertError } from '../../../Middleware'

const ContentPanel = () => {
    const [newNoteDetails, setNewNoteDetails] = useState({
        title: "",
        content: "",
        category: "",
        date: "10/15/2025"
    })
    // normal format for note's content
    const [normalFormat, setNormalFormat] = useState('')
    const [toggleChange, setToggleChange] = useState(false)
    const [isDesktop, setIsDesktop] = useState(false)

    const { selectedNote, contentPanelStatus, removeNoteStatus, updateNoteStatus } = useSelector(state => state.notes)
    const { isOnline } = useSelector(state => state.network)

    const categories = [
        'general',
        'life',
        'business',
        'personal'
    ];

    const dispatch = useDispatch()

    const handleUpdateNote = () => {
        if (!isOnline) {
            msgAlertError("Network Error, Check your connection")
        } else {
            const checkEmptyFields = Object.values(newNoteDetails).some(
                (val) =>
                    val === undefined ||
                    val === null ||
                    (typeof val === "string" && val.trim() === "")
            );

            if (checkEmptyFields || normalFormat.trim() === '') {
                msgAlertError("Please fill out all the fields")
            } else {
                dispatch(updateCurrentNote({ noteId: selectedNote.id, noteDetails: newNoteDetails }))
                    .then(() => {
                        setToggleChange(!toggleChange)
                    }).catch(err => console.log(err))
            }
        }
    }

    const handleDeleteNote = (id) => {
        if (!isOnline) {
            msgAlertError("Network Error, Check your connection")
        } else {
            dispatch(removeNote(id)).then(() => dispatch(closeNote()))
        }
    }

    const handleContentChange = (value) => {
        setNewNoteDetails((prev) => ({ ...prev, content: value.htmlValue }));
        setNormalFormat(value.textValue)
    };

    // (for security) cleaning the text before display
    const safeContent = DOMPurify.sanitize(selectedNote && selectedNote.content, { FORBID_ATTR: ['style'] });


    const editorHeader = () => {
        return (
            <span className="ql-formats toolbarBtnsContainer">
                <button className="ql-bold" aria-label="Bold"></button>
                <button className="ql-italic" aria-label="Italic"></button>
                <button className="ql-underline" aria-label="Underline"></button>
            </span>
        );
    };
    const header = editorHeader();

    useEffect(() => {
        const handleResize = () => {
            setIsDesktop(window.innerWidth >= 992)
        }

        handleResize()
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize)

    }, [])



    return (
        <>
            {isDesktop ?
                (
                    contentPanelStatus === "loading" ? (
                        <div className="spinnerContainer">
                            <Spinner className="customSpinnerBg" />
                        </div>
                    ) : (
                        selectedNote ? (
                            <div className="contentContainer">
                                <Row className="contentContainerRow">
                                    {toggleChange ? (
                                        <>
                                            <Col className="noteHeaderCol">
                                                {toggleChange ? (
                                                    <>
                                                        {updateNoteStatus === "loading" ? (
                                                            <Button
                                                                aria-label="Change"
                                                                rounded
                                                                size="small"
                                                                severity="success"
                                                                label={<Spinner
                                                                    as="span"
                                                                    animation="border"
                                                                    size="sm"
                                                                    role="status"
                                                                    aria-hidden="true"
                                                                />}
                                                            />
                                                        ) : <Button
                                                            onClick={() => {
                                                                handleUpdateNote()
                                                            }}
                                                            aria-label="Change"
                                                            rounded
                                                            size="small"
                                                            severity="success"
                                                            icon="pi pi-check" />}
                                                        <Button
                                                            rounded
                                                            size="small"
                                                            icon="pi pi-trash"
                                                            severity="danger"
                                                            disabled
                                                            aria-label="Delete" />
                                                        <Button
                                                            onClick={() => {
                                                                setToggleChange(!toggleChange)
                                                            }}
                                                            rounded
                                                            icon="pi pi-times"
                                                            size="small"
                                                            severity="secondary"
                                                            aria-label="Close"
                                                        />
                                                    </>

                                                ) : (
                                                    <>
                                                        <Button
                                                            onClick={() => setToggleChange(!toggleChange)}
                                                            rounded
                                                            size="small"
                                                            aria-label="Change"
                                                            severity="primary"
                                                            icon="pi pi-pen-to-square" />
                                                        {removeNoteStatus === "loading" ? (
                                                            <Button
                                                                rounded
                                                                size="small"
                                                                severity="danger"
                                                                label={<Spinner
                                                                    as="span"
                                                                    animation="border"
                                                                    size="sm"
                                                                    role="status"
                                                                    aria-hidden="true"
                                                                />} />
                                                        ) :
                                                            <Button
                                                                rounded
                                                                size="small"
                                                                icon="pi pi-trash"
                                                                onClick={() => {
                                                                    handleDeleteNote(selectedNote.id)
                                                                }}
                                                                severity="danger"
                                                                aria-label="Delete" />
                                                        }
                                                        <Button
                                                            rounded
                                                            icon="pi pi-times"
                                                            size="small"
                                                            severity="secondary"
                                                            aria-label="Close"
                                                            onClick={() => {
                                                                dispatch(closeNote())
                                                                setToggleChange(false)
                                                            }}
                                                        />
                                                    </>
                                                )}
                                            </Col>

                                            <Col className="noteUpdateCol">
                                                <h2 className="text-center">Update your note</h2>
                                                <div className="d-flex flex-column gap-2">
                                                    <InputText
                                                        value={newNoteDetails.title}
                                                        onChange={(e) => setNewNoteDetails({
                                                            ...newNoteDetails,
                                                            title: e.target.value
                                                        })}
                                                        type="text"
                                                        placeholder="Note's Title..."
                                                        required
                                                    />

                                                    <Dropdown
                                                        value={newNoteDetails.category}
                                                        onChange={(e) => setNewNoteDetails({
                                                            ...newNoteDetails,
                                                            category: e.value
                                                        })}
                                                        options={categories}
                                                        optionLabel="name"
                                                        placeholder="Select a Category"
                                                        className="catDropDown"
                                                        required
                                                    />
                                                </div>
                                                <Editor
                                                    value={newNoteDetails.content}
                                                    onTextChange={handleContentChange}
                                                    headerTemplate={header}
                                                    theme="snow"
                                                    className="editorBg"
                                                    placeholder='type your notes here...'
                                                    style={{ height: '320px' }}
                                                    required
                                                />
                                            </Col>
                                        </>
                                    ) : (
                                        <>
                                            <Col className="noteHeaderCol">
                                                <Button
                                                    onClick={() => setToggleChange(!toggleChange)}
                                                    aria-label="Change"
                                                    severity="primary"
                                                    size="small"
                                                    rounded
                                                    icon="pi pi-pen-to-square"
                                                />
                                                {removeNoteStatus === "loading" ? (
                                                    <Button
                                                        rounded
                                                        size="small"
                                                        severity="danger"
                                                        label={<Spinner
                                                            as="span"
                                                            animation="border"
                                                            size="sm"
                                                            role="status"
                                                            aria-hidden="true"
                                                        />} />
                                                ) :
                                                    <Button
                                                        rounded
                                                        size="small"
                                                        icon="pi pi-trash"
                                                        onClick={() => {
                                                            handleDeleteNote(selectedNote.id)
                                                        }}
                                                        severity="danger"
                                                        aria-label="Delete" />
                                                }
                                                <Button
                                                    rounded
                                                    icon="pi pi-times"
                                                    severity="secondary"
                                                    aria-label="Close"
                                                    size="small"
                                                    onClick={() => {
                                                        dispatch(closeNote())
                                                        setToggleChange(false)
                                                    }}
                                                />
                                            </Col>

                                            <Col className="contentCol">
                                                <h1 className="noteTitle">
                                                    {selectedNote.title}
                                                </h1>
                                                <span className="noteContent" dangerouslySetInnerHTML={{ __html: safeContent }} />


                                            </Col>
                                        </>
                                    )}
                                </Row>
                            </div>
                        ) : (
                            <div className="emptyContentContainer">
                                <i className="pi pi-pen-to-square mb-4" style={{ fontSize: '5rem', color: "#888" }}></i>
                                <h5 className="emptyContentText">No content available.</h5>
                            </div>
                        )
                    )
                ) : (
                    <div className="noteFullSidebarContainer">
                        <Sidebar
                            visible={contentPanelStatus === "loading" || contentPanelStatus === "success"}
                            onHide={() => dispatch(closeNote())}
                            fullScreen
                            header={(
                                <Col className="noteActionsCol">
                                    {toggleChange ? (
                                        <>
                                            {updateNoteStatus === "loading" ? (
                                                <Button
                                                    aria-label="Change"
                                                    rounded
                                                    size="small"
                                                    severity="success"
                                                    label={<Spinner
                                                        as="span"
                                                        animation="border"
                                                        size="sm"
                                                        role="status"
                                                        aria-hidden="true"
                                                    />}
                                                />
                                            ) : <Button
                                                onClick={() => {
                                                    handleUpdateNote()
                                                }}
                                                aria-label="Change"
                                                rounded
                                                size="small"
                                                severity="success"
                                                icon="pi pi-check" />}
                                            <Button
                                                size="small"
                                                rounded
                                                disabled
                                                icon="pi pi-trash"
                                                severity="danger"
                                                aria-label="Delete" />
                                            <Button
                                                onClick={() => {
                                                    setToggleChange(!toggleChange)
                                                }}
                                                rounded
                                                icon="pi pi-times"
                                                size="small"
                                                severity="secondary"
                                                aria-label="Close"
                                            />
                                        </>
                                    ) : (
                                        <>
                                            <Button
                                                onClick={() => setToggleChange(!toggleChange)}
                                                aria-label="Change"
                                                rounded
                                                size="small"
                                                severity="primary"
                                                icon="pi pi-pen-to-square" />
                                            {removeNoteStatus === "loading" ? (
                                                <Button
                                                    rounded
                                                    size="small"
                                                    severity="danger"
                                                    label={<Spinner
                                                        as="span"
                                                        animation="border"
                                                        size="sm"
                                                        role="status"
                                                        aria-hidden="true"
                                                    />} />
                                            ) :
                                                <Button
                                                    rounded
                                                    size="small"
                                                    icon="pi pi-trash"
                                                    severity="danger"
                                                    onClick={() => {
                                                        handleDeleteNote(selectedNote.id)
                                                    }}
                                                    aria-label="Delete" />
                                            }
                                            <Button
                                                rounded
                                                icon="pi pi-times"
                                                size="small"
                                                severity="secondary"
                                                aria-label="Close"
                                                onClick={() => {
                                                    dispatch(closeNote())
                                                    setToggleChange(false)
                                                }}
                                            />
                                        </>
                                    )
                                    }

                                </Col>
                            )}
                            modal={true}
                            className={selectedNote ? "noteSidebar noScrollPanel" : "noteSidebar"}
                        >
                            <Row className="noteContentRow">
                                {contentPanelStatus !== "loading" ? (
                                    toggleChange ? (
                                        <Col className="noteUpdateCol">
                                            <h2 className="text-center">Update your note</h2>
                                            <div className="d-flex flex-column gap-2">
                                                <InputText
                                                    type="text"
                                                    value={newNoteDetails.title}
                                                    onChange={(e) => setNewNoteDetails({
                                                        ...newNoteDetails,
                                                        title: e.target.value
                                                    })}
                                                    placeholder="Note's Title..."
                                                    required
                                                />

                                                <Dropdown
                                                    value={newNoteDetails.category}
                                                    onChange={(e) => setNewNoteDetails({
                                                        ...newNoteDetails,
                                                        category: e.value
                                                    })}
                                                    options={categories}
                                                    optionLabel="name"
                                                    placeholder="Select a Category"
                                                    className="catDropDown"
                                                    required
                                                />
                                            </div>

                                            <Editor
                                                value={newNoteDetails.content}
                                                onTextChange={handleContentChange}
                                                headerTemplate={header}
                                                theme="snow"
                                                className="editorBg"
                                                placeholder='type your notes here...'
                                                style={{ height: '320px' }}
                                                required
                                            />
                                        </Col>
                                    ) : (
                                        selectedNote && (
                                            <Col className="noteContentCol">
                                                <h1 className="noteTitle">{selectedNote.title}</h1>
                                                <ScrollPanel className="scrollPanel custombar1">
                                                    <span className="noteItemContentText" dangerouslySetInnerHTML={{ __html: safeContent }} />

                                                </ScrollPanel>
                                            </Col>
                                        )
                                    )
                                ) :
                                    (
                                        <div className="spinnerContainer">
                                            <Spinner className="customSpinnerBg" />
                                        </div>
                                    )
                                }
                            </Row>
                        </Sidebar>
                    </div>
                )}

        </>
    )
}

export default React.memo(ContentPanel)

