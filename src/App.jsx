import { BrowserRouter, Routes, Route } from "react-router-dom";

import {Header} from "./components/Header";
import {Footer} from "./components/Footer";

import {Home} from "./pages/Home.jsx";
import {Login} from "./pages/Login.jsx";
import {AddProject} from "./pages/AddProject";
import {Logout} from "./pages/Logout.jsx";
import {NotFound} from "./pages/404NotFound.jsx";

import "./App.css";
import "./fonts.css"

function App() {

    return (
        <BrowserRouter>

            <Header />

            <Routes>

                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/logout" element={<Logout />} />
                <Route path="/addProject" element={<AddProject />} />

                <Route path="*" element={<NotFound />} />

            </Routes>

            <Footer />

        </BrowserRouter>
    );
}

export default App;