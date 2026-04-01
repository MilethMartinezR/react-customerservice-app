import React,{useState} from "react";
import CustomerService from "../service/CustomerService";

function FindCustomer(){

    const [id,setId] = useState("");
    const [customer,setCustomer] = useState(null);

    const findCustomer = ()=>{

        CustomerService.findCustomer(id)
        .then(res=>{
            setCustomer(res.data);
        });

    }

    return(

        <div>

            <h2>Find Customer</h2>

            <input
                type="number"
                placeholder="Customer ID"
                onChange={(e)=>setId(e.target.value)}
            />

            <button onClick={findCustomer}>
                Search
            </button>

            {customer && (

                <div>
                    <p>ID: {customer.id}</p>
                    <p>Name: {customer.firstName}</p>
                    <p>Last Name: {customer.lastName}</p>
                    <p>Address: {customer.address}</p>
                    <p>Location: {customer.location}</p>
                </div>

            )}

        </div>

    )

}

export default FindCustomer;