import React, {useEffect, useState} from "react";
import CustomerService from "../service/CustomerService";

function AllCustomers(){

    const [customers, setCustomers] = useState([]);

    useEffect(()=>{
        CustomerService.getAllCustomers()
        .then(res => {
            setCustomers(res.data);
        });
    },[]);

    return(

        <div>
            <h2>All Customers</h2>

            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Address</th>
                        <th>Location</th>
                    </tr>
                </thead>

                <tbody>

                    {customers.map(customer => (

                        <tr key={customer.id}>
                            <td>{customer.id}</td>
                            <td>{customer.firstName}</td>
                            <td>{customer.lastName}</td>
                            <td>{customer.address}</td>
                            <td>{customer.location}</td>
                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    )

}

export default AllCustomers;
