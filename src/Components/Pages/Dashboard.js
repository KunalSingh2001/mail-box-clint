import React from 'react';
import { Navbar, Container } from "react-bootstrap";
function Dashboard() {
    return (
        <div>
            <Navbar bg="light" variant="light" expand="lg" className="shadow-sm mb-4">
                <Container>
                    <div className=" fst-italic">
                        Welcome to Expense Tracker!!!
                    </div>
                </Container>
            </Navbar>
        </div>
    );
}

export default Dashboard;