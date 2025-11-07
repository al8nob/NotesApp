import React from 'react'
import { Col } from 'react-bootstrap'
import { Badge } from 'primereact/badge';
import { Ripple } from 'primereact/ripple';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSelectedNote } from '../notesThunk';
import DOMPurify from "dompurify";
import { msgAlertError } from '../../../Middleware';

const CategoryItem = ({ note }) => {
    const { isOnline } = useSelector(state => state.network)
    const dispatch = useDispatch()
    const handleSelectedNote = (id) => {
        if (!isOnline) {
            msgAlertError("Network Error, Check your connection")
        } else {
            dispatch(fetchSelectedNote(id))
        }
    }

    const safeContent = DOMPurify.sanitize(note.content, { FORBID_ATTR: ['style'] })

    return (
        <Col onClick={() => handleSelectedNote(note.id)} className="catItemCol">
            <div className="p-ripple">
                <Col className="catDateCol">
                    <span className="catNameText">
                        <Badge className="catBadge" size="medium"></Badge>
                        {`${note.category.slice(0, 1).toUpperCase()}${note.category.slice(1)}`}
                    </span>
                    <span className="catNoteDateText">{note.date}</span>
                </Col>
                <Col className="catNoteDetails">
                    <h3 className="catItemTitle">{note.title.length > 30 ? `${note.title.slice(0, 30)} ...` : note.title}</h3>
                    <span className="catItemNoteText" dangerouslySetInnerHTML={{ __html: safeContent.length > 100 ? `${safeContent.slice(0, 100)} ...` : safeContent }} />

                </Col>
                <Ripple />
            </div>
        </Col>
    )
}

export default React.memo(CategoryItem)