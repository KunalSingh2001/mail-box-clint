import { Navbar, Container } from "react-bootstrap";
import { Link } from 'react-router-dom';
function NavBar() {
 return (
    <Navbar bg="light" variant="light" expand="lg" className="shadow-sm mb-4">
        <Container>
            <div className=" fst-italic">
                Welcome to Expense Tracker!!!
            </div>
            <Link to="dashboard"> Dashboard</Link>
            <Link to="send-email"> Send email</Link>
        </Container>
    </Navbar>
 );
}


export default NavBar;