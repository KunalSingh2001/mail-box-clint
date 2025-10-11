import React, { useState, useRef, useSe } from "react";
import { useSelector } from "react-redux";
import { Editor } from "react-draft-wysiwyg";
import { EditorState } from "draft-js";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import axios from "axios";
import NavBar from "./NavBar";

function SendBox() {
    const token = useSelector((state) => state.auth.token);
    const [editorState, setEditorState] = useState(EditorState.createEmpty());

    const toRef = useRef();
    const subjectRef = useRef();
    async function handleSendEmail(e) {
        e.preventDefault();
        const to = toRef.current.value.trim();
        const subject = subjectRef.current.value.trim();
        const message = editorState.getCurrentContent().getPlainText().trim();

        // Basic frontend validation
        if (!to || !subject || !message) {
            alert("All fields are required.");
            return;
        }

        try {
            const res = await axios.post(
                "http://localhost:5000/api/mail/send",
                { to, subject, message },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (res.status === 200 || res.status === 201) {
                alert("Email sent successfully!");
            } else {
                console.warn("Unexpected response status:", res.status);
                alert("Something went wrong. Please try again later.");
            }
            toRef.current.value = "";
            subjectRef.current.value = "";
            setEditorState(EditorState.createEmpty());
        } catch (error) {
            alert("Something went wrong. Please try again later.");
            console.error("Error sending email:", error.response?.data || error.message);
        }

    }

    return (
        <>
            {/* Navbar */}
            <NavBar/>

            {/* Page content */}
            <div className="container py-5">
                <div className="card shadow-lg border-0 mx-auto" style={{ maxWidth: "100%" }}>
                    <div className="card-body p-4">
                        <form onSubmit={handleSendEmail}>
                            {/* To */}
                            <div className="mb-3">
                                <label htmlFor="to" className="form-label fw-semibold">To</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    id="to"
                                    placeholder="recipient@example.com"
                                    ref={toRef}
                                />
                            </div>

                            {/* Subject */}
                            <div className="mb-3">
                                <label htmlFor="subject" className="form-label fw-semibold">Subject</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="subject"
                                    placeholder="Enter subject"
                                    ref={subjectRef}
                                />
                            </div>

                            {/* Message Body */}
                            <div className="mb-3">
                                <Editor
                                    editorState={editorState}
                                    wrapperClassName="demo-wrapper"
                                    editorClassName="demo-editor border p-3"
                                    toolbarClassName="border-bottom"
                                    onEditorStateChange={setEditorState}
                                    placeholder="Write your message..."
                                />
                            </div>

                            {/* Action Buttons */}
                            <div className="d-flex align-items-center justify-content-between">
                                <button type="submit" className="btn btn-primary px-4">Send</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}

export default SendBox;