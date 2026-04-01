import React from "react";
import ReactDOM from "react-dom/client";
import './index.css';
import {BrowserRouter, Routes, Route} from "react-router-dom";

import 'primereact/resources/themes/lara-light-indigo/theme.css';   // theme
import 'primereact/resources/primereact.min.css';                       // core css
import 'primeicons/primeicons.css';                                 // icons

import AllCustomers from "./components/AllCustomers";
import SaveCustomer from "./components/SaveCustomer";
import DeleteCustomer from "./components/DeleteCustomer";
import FindCustomer from "./components/FindCustomer";
import Menu from "./Menu";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(

    <BrowserRouter>

        <Menu/>

        <Routes>

            <Route path="/" element={<AllCustomers/>}/>
            <Route path="/save" element={<SaveCustomer/>}/>
            <Route path="/delete" element={<DeleteCustomer/>}/>
            <Route path="/find" element={<FindCustomer/>}/>

        </Routes>

    </BrowserRouter>

);