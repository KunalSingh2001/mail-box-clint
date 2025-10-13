import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { Link } from 'react-router-dom';
import "./GetEmail.css"
import axios from "axios";
import EmailModal from "./EmailModal";

function GetEmail() {
    const token = useSelector((state) => state.auth.token);
    const [emails, setEmails] = useState([]);
    const [selectedEmail, setSelectedEmail] = useState(null);
    useEffect(() => {
        async function fetchEmails() {
            const res = await axios.get("http://localhost:5000/api/mail/get-mail", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            const navigationEntries = performance.getEntriesByType("navigation");
            if (navigationEntries.length > 0 && navigationEntries[0].type === "reload") {
                await MarkasReadAll();
            }
            setEmails(res.data.mail.rows)
        }
        fetchEmails();
    }, [])

    async function MarkasRead(item) {
        await axios.get(`http://localhost:5000/api/mail/mark-as-read/${item.id}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        setSelectedEmail(item)
        setEmails(prev =>
            prev.map(mail =>
                mail.id === item.id ? { ...mail, is_read: "1" } : mail
            )
        );
        console.log("emails", emails);
        setSelectedEmail({ ...item, read: 1 });
    }

    async function MarkasReadAll(item) {
        console.log('enter');
        await axios.get(`http://localhost:5000/api/mail/mark-as-read-all`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        setSelectedEmail(item)
        setEmails(prev =>
            prev.map(mail =>
                ({ ...mail, is_read: "1" })
            )
        );
    }


    return (
        <div className="container-fluid">
            <div className="row">
                <div className="col-md-2 sidebar p-3">
                    <Link to="send-email" className="btn btn-compose mb-3"> Compose</Link>
                    <ul className="list-unstyled">
                        <li className="mb-2 fw-semibold text-primary">Inbox ({emails.filter(email => email.read === 0).length}+)</li>
                        <li className="mb-2">Unread</li>
                        <li className="mb-2">Starred</li>
                        <li className="mb-2">Drafts</li>
                        <li className="mb-2">Sent</li>
                        <li className="mb-2">Archive</li>
                        <li className="mb-2">Spam</li>
                        <li className="mb-2">Deleted Items</li>
                    </ul>
                </div>

                <div className="col-md-10 p-0">
                    <div className="search-bar">
                        <input
                            type="text"
                            placeholder="Find messages, documents, photos or people"
                        />
                    </div>

                    <div className="p-3">
                        <div className="email-list">
                            {emails.map((item, index) => (
                                <div
                                    className={`email-item d-flex justify-content-between align-items-center p-2 border-bottom ${item.is_read === "0" ? "unread" : ""}`}
                                    key={index}
                                    style={{ cursor: "pointer" }}
                                >
                                    <div className="d-flex align-items-center" onClick={() => MarkasRead(item)}>
                                        {/* Blue dot for unread mails */}
                                        {item.is_read === "0" && (
                                            <span
                                                className="blue-dot me-2"
                                                style={{
                                                    width: "10px",
                                                    height: "10px",
                                                    backgroundColor: "#007bff",
                                                    borderRadius: "50%",
                                                    display: "inline-block"
                                                }}
                                            ></span>
                                        )}

                                        <span className="sender fw-bold">{item.from}</span>&nbsp;—&nbsp;
                                        <span className="subject text-muted">{item.Subject}</span>
                                    </div>

                                    <div className="d-flex align-items-center">
                                        <span className="time text-secondary small me-2">{item.created_at}</span>
                                        <span
                                            className="text-danger"
                                            style={{ cursor: "pointer" }}
                                            // onClick={async (e) => {
                                            //     e.stopPropagation(); 
                                            //     await deleteMail(item);
                                            // }}
                                            title="Delete Mail"
                                        >
                                            <i className="bi bi-trash-fill"></i>
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            {selectedEmail && (
                <EmailModal email={selectedEmail} onClose={() => setSelectedEmail(null)} />
            )}
        </div>
    );
}

export default GetEmail;