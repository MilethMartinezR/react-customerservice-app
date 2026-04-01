import React, {useState} from "react";
import CustomerService from "../service/CustomerService";

function SaveCustomer(){

    const [customer, setCustomer] = useState({
        firstName:"",
        lastName:"",
        address:"",
        location:""
    });

    const handleChange = (e)=>{
        setCustomer({
            ...customer,
            [e.target.name]:e.target.value
        });
    }

    const saveCustomer = (e)=>{
        e.preventDefault();

        CustomerService.saveCustomer(customer)
        .then(()=>{
            alert("Customer saved successfully");
        });
    }

    return(

        <div>

            <h2>Save Customer</h2>

            <form onSubmit={saveCustomer}>

                <input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    onChange={handleChange}
                />

                <br/>

                <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    onChange={handleChange}
                />

                <br/>

                <input
                    type="text"
                    name="address"
                    placeholder="Address"
                    onChange={handleChange}
                />

                <br/>

                <input
                    type="text"
                    name="location"
                    placeholder="Location"
                    onChange={handleChange}
                />

                <br/><br/>

                <button type="submit">
                    Save
                </button>

            </form>

        </div>

    )

}

export default SaveCustomer;