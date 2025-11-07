import React, { useEffect } from "react";
import "./App.css";
import Menu from "./components/Menu/Menu";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Col, Container, Row } from "react-bootstrap";
import CategoryHeader from "./features/categories/components/CategoryHeader";
import CategoryLists from "./features/categories/components/CategoryLists";
import ContentPanel from "./features/categories/components/ContentPanel";
import { selectFilteredNotes } from "./features/notesSelectors";
import { msgAlertError, msgAlertInfo, msgAlertSuccess } from "./Middleware";
import { setOffline, setOnline } from "./networkSlice";


const App = () => {
  const { subPage } = useParams()
  const { user } = useSelector(state => state.auth)
  const { visible } = useSelector(state => state.sidebar)
  const { isOnline } = useSelector(state => state.network)
  const notes = useSelector(selectFilteredNotes(subPage))
  const navigate = useNavigate()
  const dispatch = useDispatch()



  useEffect(() => {
    if (user === null) {
      msgAlertInfo("You have to login first.")
      navigate("/login")
    }
  }, [navigate, user])



  useEffect(() => {
    const handleOnline = () => {
      dispatch(setOnline())
      msgAlertSuccess("You're online now.")
      console.log(isOnline)
    };

    const handleOffline = () => {
      dispatch(setOffline())
      msgAlertError("Network Error, Check your connection")
      console.log(isOnline)
    }

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);


    // Cleanup
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [dispatch, isOnline]);


  return (
    <>
      <Menu notes={notes} />
      <Container >
        <div className={visible ? "layoutContainer open" : "layoutContainer close"}>
          <Row className="mainPanelRow">
            <Col className="notesPanelCol">
              <CategoryHeader catName={subPage ? `${subPage.slice(0, 1).toUpperCase()}${subPage.slice(1)}` : "General"} catNumNotes={notes.length} />
              <CategoryLists notes={notes} />
            </Col>
            <Col className="contentPanelCol">
              <ContentPanel />
            </Col>
          </Row>
        </div>
      </Container>
    </>
  );
}

export default App;
