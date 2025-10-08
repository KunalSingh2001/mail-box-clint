import React, { useRef, useState } from 'react';
import { Form, Button, Card, Alert } from "react-bootstrap";
import { Link, useHistory } from 'react-router-dom';
import react from "react";
import axios from "axios";
import { useDispatch } from 'react-redux';
import { authActions } from '../redux/auth';
function Login() {
     const dispath = useDispatch();
    const history = useHistory();
    const emailRef = useRef();
    const passwordRef = useRef();

    const [successMsg, setSuccessMsg] = useState("");
    const [errorMsg, setErrorMsg] = useState("");

    async function LoginSubmitHandler(event) {
        event.preventDefault();
        const email = emailRef.current.value;
        const password = passwordRef.current.value;

        try {
            const res = await axios.post("http://localhost:5000/api/auth/login", {
                email,
                password,
            });

            const data = res.data;
            console.log('data',data);
            if (res.status === 200 || res.status === 201) {
                history.push('/dashboard');
                dispath(authActions.login(data));
                setTimeout(() => { setSuccessMsg("") }, 3000)
                emailRef.current.value = "";
                passwordRef.current.value = "";
            }
        } catch (error) {

            if (error.response) {
                const errMsg = error.response.data.msg || "Something went wrong!";
                setErrorMsg(errMsg);
            } else if (error.request) {
                setErrorMsg("No response from server. Please try again.");
            } else {
                setErrorMsg("Error: " + error.message);
            }

            setTimeout(() => setErrorMsg(""), 3000);
        }
    }

    return  (
        <div className="d-flex justify-content-center align-items-center min-vh-100 auth-container">
            <Card className="p-4 shadow register-card">
                <h3 className="text-center mb-4">Login</h3>
                <Form onSubmit={LoginSubmitHandler}>
                    {successMsg && (
                        <Alert variant="success">
                            {successMsg}
                        </Alert>
                    )}

                    {
                        errorMsg && (
                            <Alert variant="danger">
                                {errorMsg}
                            </Alert>
                        )
                    }
                    <Form.Group className="mb-3" controlId="formBasicEmail" autoComplete="off">
                        <Form.Label>Email address</Form.Label>
                        <Form.Control type="email" placeholder="Enter email" ref={emailRef} />
                        <Form.Text className="text-muted">
                            We'll never share your email with anyone else.
                        </Form.Text>
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="formBasicPassword">
                        <Form.Label>Password</Form.Label>
                        <Form.Control type="password" placeholder="Password" ref={passwordRef} />
                    </Form.Group>
                    
                    <Button variant="primary" type="submit" className="w-100">
                        Login
                    </Button>
                    <div className="text-center">
                        <small>
                            Don't have an account? <Link to="/register">Register</Link>
                        </small>
                    </div>
                </Form>
            </Card>
        </div>
    );
}

export default Login;