
import { BrowserRouter as Router, Route, Switch, Redirect } from "react-router-dom";
import { useSelector } from "react-redux";
import './App.css';
import NavBar from './Components/Elements/NavBar';
import Register from "./Components/Auth/Register";
import Login from "./Components/Auth/Login";
import Dashboard from "./Components/Pages/Dashboard"

function App() {
    const token = useSelector((state) => state.auth);
    return (
        <>
            {!token &&
                <NavBar />
            }
            <Router>
                <Switch>
                    <Route path="/" exact>
                        {token? <Redirect to="/dashboard"/>: <Redirect to="/login"/>}
                    </Route>
                    <Route path="/login" exact>
                        {token? <Redirect to="/dashboard"/>: <Login/>}
                    </Route>
                    <Route path="/register" component={Register} />
                    <Route path="/dashboard" component={Dashboard} />
                </Switch>
            </Router>
        </>
    );
}

export default App;
