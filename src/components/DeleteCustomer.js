import React, {useState} from "react";
import CustomerService from "../service/CustomerService";

function DeleteCustomer(){

    const [id,setId] = useState("");

    const deleteCustomer = ()=>{

        CustomerService.deleteCustomer(id)
        .then(()=>{
            alert("Customer deleted");
        });

    }

    return(

        <div>

            <h2>Delete Customer</h2>

            <input
                type="number"
                placeholder="Customer ID"
                onChange={(e)=>setId(e.target.value)}
            />

            <button onClick={deleteCustomer}>
                Delete
            </button>

        </div>

    )

}

export default DeleteCustomer;