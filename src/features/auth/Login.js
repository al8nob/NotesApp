import React, { useEffect, useState } from 'react'
import "./Login.css"
import { Col, Container, Form, Row, Spinner } from 'react-bootstrap';
import { Button } from 'primereact/button';
import { NavLink, useNavigate } from 'react-router-dom';
import { login } from './authThunk';
import { useDispatch, useSelector } from 'react-redux';
import { msgAlertError, msgAlertSuccess } from '../../Middleware';
import { setOffline, setOnline } from '../../networkSlice';

const Login = () => {
    const [userData, setUserData] = useState({
        email: "",
        password: "",
    })
    const [validated, setValidated] = useState(false);
    const { user, status } = useSelector(state => state.auth)
    const { isOnline } = useSelector(state => state.network)

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleSubmit = (event) => {
        event.preventDefault();
        if (!isOnline) {
            msgAlertError("Network Error, Check your connection.")
        } else {
            const form = event.currentTarget;
            if (form.checkValidity() === false) {
                event.stopPropagation();
            } else {
                dispatch(login(userData))
                    .unwrap()
                    .then(() => {
                        navigate("/") // after logging in , navigate to main page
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
                        <h1 className="">Login</h1>
                        <p className="text-center m-0">Welcome back! Time to write, plan, and create.</p>
                    </div>
                </Col>
            </Row>

            <Row>
                <Form noValidate validated={validated} onSubmit={handleSubmit} >
                    <Row className="loginCustomRowStyle">
                        <Form.Group as={Col} controlId="validationCustom01">
                            <Form.Control
                                value={userData.email}
                                onChange={(e) => {
                                    setUserData({ ...userData, email: e.target.value })
                                }}
                                required
                                type="email"
                                placeholder='Email' />
                            <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                            <Form.Control.Feedback type="invalid">
                                Enter a valid email.
                            </Form.Control.Feedback>
                        </Form.Group>
                        <Form.Group as={Col} controlId="validationCustom02">
                            <Form.Control
                                value={userData.password}
                                onChange={(e) => {
                                    setUserData({ ...userData, password: e.target.value })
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

                    <Row className="loginCustomRowStyle">
                        <div className="d-flex align-items-center justify-content-center">
                            {status === "loading" ? <Button
                                style={{ paddingInline: "6rem" }}
                                label={(<Spinner
                                    as="span"
                                    animation="border"
                                    size="sm"
                                    role="status"
                                    aria-hidden="true"
                                />)}
                                className="mt-3"
                                disabled
                            />
                                : <Button
                                    style={{ paddingInline: "6rem" }}
                                    label="Login"
                                    className="mt-3"
                                />}
                        </div>

                        <p className="text-center mt-2">
                            <NavLink className="text-decoration-none" to="/register">Create an account.</NavLink>
                        </p>
                    </Row>
                </Form>
            </Row>
        </Container>
    )
}

export default React.memo(Login)