import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from "axios";
import { Form, Button, Card, Alert } from "react-bootstrap";
import "../Auth/Register.css"
function Register() {
    const emailRef = useRef();
    const passwordRef = useRef();
    const confirmPasswordRef = useRef();

    const [successMsg, setSuccessMsg] = useState("");
    const [errorMsg, setErrorMsg] = useState("");

    async function RegisterSubmitHandler(event) {
        event.preventDefault();
        const email = emailRef.current.value;
        const password = passwordRef.current.value;
        const conform_Password = confirmPasswordRef.current.value;

        if (password !== conform_Password) {
            setErrorMsg("Password doesn't match with confirm password!")
            setTimeout(() => { setErrorMsg("") }, 3000);
            return;
        }

        try {
            const res = await axios.post("http://localhost:5000/api/auth/register", {
                email,
                password,
            });


            const data = res.data;
            if (res.status === 200 || res.status === 201) {

                setSuccessMsg("User register successfully!");
                setTimeout(() => { setSuccessMsg("") }, 3000)
                emailRef.current.value = "";
                passwordRef.current.value = "";
                confirmPasswordRef.current.value = "";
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


    return (

        <div className="d-flex justify-content-center align-items-center min-vh-100 auth-container">
            <Card className="p-4 shadow register-card">
                <h3 className="text-center mb-4">Register</h3>
                <Form onSubmit={RegisterSubmitHandler}>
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
                    <Form.Group className="mb-3" controlId="formBasicConfirmPassword">
                        <Form.Label>Confirm Password</Form.Label>
                        <Form.Control type="password" placeholder="Confirm Password" ref={confirmPasswordRef} />
                    </Form.Group>
                    <Button variant="primary" type="submit" className="w-100">
                        Submit
                    </Button>
                    <div className="text-center">
                        <small>
                            Already have an account? <Link to="/login">Login</Link>
                        </small>
                    </div>
                </Form>
            </Card>
        </div>
    )
}

export default Register;