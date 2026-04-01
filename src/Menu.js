import React from "react";
import {Link} from "react-router-dom";

function Menu(){

    return(

        <div>

            <h2>Customer Menu</h2>

            <ul>

                <li>
                    <Link to="/">All Customers</Link>
                </li>

                <li>
                    <Link to="/save">Save Customer</Link>
                </li>

                <li>
                    <Link to="/delete">Delete Customer</Link>
                </li>

                <li>
                    <Link to="/find">Find Customer</Link>
                </li>

            </ul>

        </div>

    )

}

export default Menu;