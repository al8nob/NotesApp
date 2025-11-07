import React, { useEffect } from 'react'
import "./CategoryLists.css"
import { Row, Spinner } from 'react-bootstrap'
import CategoryItem from './CategoryItem'
import { useDispatch, useSelector } from 'react-redux'
import { fetchNotes } from '../notesThunk'


const CategoryLists = ({ notes }) => {
    const { status, filteredNotes, searchVal } = useSelector(state => state.notes)
    const { isOnline } = useSelector(state => state.network)
    const dispatch = useDispatch()

    const renderNotes = (data) => {
        return data.length > 0 ? data.map((item) => (
            <CategoryItem
                key={item.id}
                note={item}
            />
        )) : <h5 className="text-center">No notes.</h5>
    }

    useEffect(() => {
        if (isOnline) {
            dispatch(fetchNotes())
        }
    }, [dispatch, isOnline])



    return (
        <Row className="catListsItemsRow">
            {
                status === "loading" ?
                    (
                        <div className="spinnerContainer">
                            <Spinner className="customSpinnerBg" />
                        </div>
                    ) : (
                        searchVal.value ? renderNotes(filteredNotes) : renderNotes(notes)
                    )
            }
        </Row>
    )
}

export default React.memo(CategoryLists)