import React from "react";
import "./EmailModal.css";

const EmailModal = ({ email, onClose }) => {
  if (!email) return null;

  return (
    <div className="email-modal-overlay">
      <div className="email-modal">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center border-bottom pb-2">
          <h5 className="fw-bold mb-0">{email.Subject}</h5>
          <button className="btn-close" onClick={onClose}></button>
        </div>

        {/* Sender Info */}
        <div className="d-flex align-items-center mt-3">
          <div
            className="rounded-circle bg-primary text-white d-flex justify-content-center align-items-center me-3"
            style={{ width: "40px", height: "40px", fontWeight: "bold" }}
          >
            {email.from?.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="fw-bold">{email.from}</div>
            <div className="text-muted small">To: {email.to}</div>
          </div>
          <div className="ms-auto text-muted small">
            {new Date(email.createdAt).toLocaleString()}
          </div>
        </div>

        {/* Body */}
        <div className="mt-3 border-top pt-3" style={{ whiteSpace: "pre-wrap" }}>
          {email.body}
        </div>

        {/* Action Buttons */}
        <div className="d-flex gap-3 mt-4">
          <button className="btn btn-outline-primary">
            <i className="bi bi-reply"></i> Reply
          </button>
          <button className="btn btn-outline-secondary">
            <i className="bi bi-reply-all"></i> Reply all
          </button>
          <button className="btn btn-outline-dark">
            <i className="bi bi-forward"></i> Forward
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmailModal;
