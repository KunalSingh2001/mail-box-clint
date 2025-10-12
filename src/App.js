
import { BrowserRouter as Router, Route, Switch, Redirect } from "react-router-dom";
import { useSelector } from "react-redux";
import './App.css';
import NavBar from './Components/Elements/NavBar';
import Register from "./Components/Auth/Register";
import Login from "./Components/Auth/Login";
import Dashboard from "./Components/Pages/Dashboard"
import SendBox from "./Components/Pages/SendBox";
import GetEmail from "./Components/Pages/GetEmail";
function App() {
    const token = useSelector((state) => state.auth.token);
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

                    <Route path="/dashboard" exact>
                        {token? <Dashboard/>: <Redirect to="/login"/>}
                    </Route>
                    <Route path="/send-email" exact>
                        {token? <SendBox/>: <Redirect to="/login"/>}
                    </Route>
                    <Route path="/get-all-email" exact>
                        {token? <GetEmail/>: <Redirect to="/login"/>}
                    </Route>
                    
                </Switch>
            </Router>
        </>
    );
}

export default App;
