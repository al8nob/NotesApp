import React, { useEffect, useState } from 'react'
import "./Register.css"
import { Col, Container, Form, Row, Spinner } from 'react-bootstrap';
import { Button } from 'primereact/button';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { createAccount } from './authThunk';
import { setOffline, setOnline } from '../../networkSlice';
import { msgAlertError, msgAlertSuccess } from '../../Middleware';


const Register = () => {
    const [newUserData, setNewUserData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        notes: []
    })
    const [validated, setValidated] = useState(false);
    const { user, status } = useSelector((state) => state.auth);
    const { isOnline } = useSelector(state => state.network)

    const dispatch = useDispatch()
    const navigate = useNavigate();



    const handleSubmit = (event) => {
        event.preventDefault();
        if (!isOnline) {
            msgAlertError("Network Error, Check your connection.")
        } else {
            const form = event.currentTarget;
            if (form.checkValidity() === false) {
                event.stopPropagation();
            } else {
                dispatch(createAccount(newUserData)).unwrap().then(() => {
                    navigate("/login")
                }).catch(err => console.log(err))
            }
            setValidated(true);
        }
    };

    useEffect(() => {
        if (user) {
            navigate("/")
        }
    }, [navigate, user])

    useEffect(() => {
        const handleOnline = () => {
            dispatch(setOnline())
            msgAlertSuccess("You're online now.")
        };

        const handleOffline = () => {
            dispatch(setOffline())
            msgAlertError("Network Error, Check your connection")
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
        <Container className="customWidthContainer">
            <Row className="mainRow">
                <Col className="customColStyle">
                    <div className="mt-5">
                        <h1 className="">Register</h1>
                        <p className="text-center m-0">Create an account to be able to record notes.</p>
                    </div>
                </Col>
            </Row>

            <Row>
                <Form noValidate validated={validated} onSubmit={handleSubmit} >
                    <Row className="registerCustomRowStyle">
                        <Form.Group as={Col} controlId="validationCustom01">
                            <Form.Control
                                value={newUserData.firstName}
                                onChange={(e) => {
                                    setNewUserData({ ...newUserData, firstName: e.target.value })
                                }}
                                required
                                type="text"
                                placeholder='First name'
                            />
                            <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                            <Form.Control.Feedback type="invalid">
                                Enter a valid name.
                            </Form.Control.Feedback>
                        </Form.Group>
                        <Form.Group as={Col} controlId="validationCustom02">
                            <Form.Control
                                value={newUserData.lastName}
                                onChange={(e) => {
                                    setNewUserData({ ...newUserData, lastName: e.target.value })
                                }}
                                required
                                type="text"
                                placeholder='Last name' />
                            <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                            <Form.Control.Feedback type="invalid">
                                Enter a valid name.
                            </Form.Control.Feedback>
                        </Form.Group>
                    </Row>

                    <Row className="registerCustomRowStyle">
                        <Form.Group as={Col} controlId="validationCustom03">
                            <Form.Control
                                value={newUserData.email}
                                onChange={(e) => {
                                    setNewUserData({ ...newUserData, email: e.target.value })
                                }}
                                required
                                type="email"
                                placeholder='Email' />
                            <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                            <Form.Control.Feedback type="invalid">
                                Enter a valid email.
                            </Form.Control.Feedback>
                        </Form.Group>
                        <Form.Group as={Col} controlId="validationCustom04">
                            <Form.Control
                                value={newUserData.password}
                                onChange={(e) => {
                                    setNewUserData({ ...newUserData, password: e.target.value })
                                }}
                                required
                                type="password"
                                placeholder='Password' />
                            <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                            <Form.Control.Feedback type="invalid">
                                Enter a valid password.
                            </Form.Control.Feedback>
                        </Form.Group>
                    </Row>
                    <Row className="registerCustomRowStyle">
                        <div className="d-flex flex-column align-items-center justify-content-center">

                            {status === "loading" ?
                                <Button
                                    style={{ paddingInline: "6.8rem" }}
                                    type="submit"
                                    disabled
                                    label={(
                                        <Spinner
                                            as="span"
                                            animation="border"
                                            size="sm"
                                            role="status"
                                            aria-hidden="true"
                                        />)} className="mt-3"
                                />
                                : <Button
                                    style={{ paddingInline: "4rem" }}
                                    type="submit"
                                    label="Create account"
                                    className="mt-3" />}
                        </div>

                        <p className="text-center mt-2">
                            <NavLink className="text-decoration-none" to="/login">Login here.</NavLink>
                        </p>
                    </Row>
                </Form>
            </Row>
        </Container>
    )
}

export default React.memo(Register)