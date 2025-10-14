import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import "./GetEmail.css";
import axios from "axios";
import EmailModal from "./EmailModal";

function GetEmail() {
    const token = useSelector((state) => state.auth.token);
    const [emails, setEmails] = useState([]);
    const [selectedEmail, setSelectedEmail] = useState(null);
    const [selectedSection, setSelectedSection] = useState("inbox"); // 👈 NEW STATE

    // Fetch emails whenever section changes
    useEffect(() => {
        let intervalId;

        async function fetchEmails() {
            try {
                const endpoint =
                    selectedSection === "inbox"
                        ? "http://localhost:5000/api/mail/get-mail"
                        : "http://localhost:5000/api/mail/get-sent-mail";

                const res = await axios.get(endpoint, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                setEmails(res.data.mail.rows);
            } catch (error) {
                console.error("Error fetching emails:", error);
            }
        }

        fetchEmails();

        intervalId = setInterval(fetchEmails, 2000);

        return () => clearInterval(intervalId);
    }, [selectedSection, token]); 
    
    async function MarkasRead(item) {
        await axios.get(`http://localhost:5000/api/mail/mark-as-read/${item.id}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        setSelectedEmail(item);
        setEmails((prev) =>
            prev.map((mail) =>
                mail.id === item.id ? { ...mail, is_read: "1" } : mail
            )
        );
    }

    // Delete mail
    async function deleteEmail(item) {
        await axios.delete(`http://localhost:5000/api/mail/delete-mail/${item.id}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        setEmails(emails.filter((record) => record.id !== item.id));
        alert("Deleted");
    }

    return (
        <div className="container-fluid">
            <div className="row">
                {/* Sidebar */}
                <div className="col-md-2 sidebar p-3">
                    <Link to="send-email" className="btn btn-compose mb-3">
                        Compose
                    </Link>
                    <ul className="list-unstyled">
                        <li
                            className={`mb-2 fw-semibold ${selectedSection === "inbox" ? "text-primary" : ""
                                }`}
                            style={{ cursor: "pointer" }}
                            onClick={() => setSelectedSection("inbox")}
                        >
                            Inbox ({emails.filter((email) => email.is_read === "0").length}+)
                        </li>

                        <li
                            className={`mb-2 ${selectedSection === "sent" ? "text-primary fw-semibold" : ""
                                }`}
                            style={{ cursor: "pointer" }}
                            onClick={() => setSelectedSection("sent")}
                        >
                            Sent
                        </li>

                        <li className="mb-2">Drafts</li>
                        <li className="mb-2">Archive</li>
                        <li className="mb-2">Spam</li>
                        <li className="mb-2">Deleted Items</li>
                    </ul>
                </div>

                {/* Main Section */}
                <div className="col-md-10 p-0">
                    <div className="search-bar">
                        <input
                            type="text"
                            placeholder={`Search in ${selectedSection}`}
                        />
                    </div>

                    <div className="p-3">
                        <h5 className="mb-3 text-capitalize">
                            {selectedSection === "inbox" ? "Inbox" : "Sent"} Emails
                        </h5>

                        <div className="email-list">
                            {emails.length === 0 ? (
                                <p className="text-muted">No emails found.</p>
                            ) : (
                                emails.map((item, index) => (
                                    <div
                                        className={`email-item d-flex justify-content-between align-items-center p-2 border-bottom ${item.is_read === "0" ? "unread" : ""
                                            }`}
                                        key={index}
                                        style={{ cursor: "pointer" }}
                                    >
                                        <div
                                            className="d-flex align-items-center"
                                            onClick={() => MarkasRead(item)}
                                        >
                                            {item.is_read === "0" && (
                                                <span
                                                    className="blue-dot me-2"
                                                    style={{
                                                        width: "10px",
                                                        height: "10px",
                                                        backgroundColor: "#007bff",
                                                        borderRadius: "50%",
                                                        display: "inline-block",
                                                    }}
                                                ></span>
                                            )}
                                            <span className="sender fw-bold">{item.from}</span>
                                            &nbsp;—&nbsp;
                                            <span className="subject text-muted">
                                                {item.Subject}
                                            </span>
                                        </div>

                                        <div className="d-flex align-items-center">
                                            <span className="time text-secondary small me-2">
                                                {item.created_at}
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() => deleteEmail(item)}
                                                className="btn btn-danger btn-sm"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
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
