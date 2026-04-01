import React, { useState, useRef } from "react";
import CustomerService from "../service/CustomerService";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { Toast } from 'primereact/toast';

function SaveCustomer() {
    const [customer, setCustomer] = useState({
        firstName: "",
        lastName: "",
        address: "",
        location: ""
    });
    const toast = useRef(null);

    const handleChange = (e) => {
        setCustomer({
            ...customer,
            [e.target.name]: e.target.value
        });
    };

    const saveCustomer = (e) => {
        e.preventDefault();
        CustomerService.saveCustomer(customer)
            .then(() => {
                toast.current.show({ severity: 'success', summary: 'Success', detail: 'Customer Saved' });
                // Limpiar el formulario
                setCustomer({
                    firstName: "",
                    lastName: "",
                    address: "",
                    location: ""
                });
            })
            .catch(error => {
                toast.current.show({ severity: 'error', summary: 'Error', detail: 'Could not save customer' });
                console.error("Error saving customer: ", error);
            });
    };

    return (
        <Card title="Add Customer">
            <Toast ref={toast} />
            <form onSubmit={saveCustomer} className="p-fluid">
                <div className="p-field" style={{ marginBottom: '1rem' }}>
                    <span className="p-float-label">
                        <InputText id="firstName" name="firstName" value={customer.firstName} onChange={handleChange} />
                        <label htmlFor="firstName">First Name</label>
                    </span>
                </div>
                <div className="p-field" style={{ marginBottom: '1rem' }}>
                    <span className="p-float-label">
                        <InputText id="lastName" name="lastName" value={customer.lastName} onChange={handleChange} />
                        <label htmlFor="lastName">Last Name</label>
                    </span>
                </div>
                <div className="p-field" style={{ marginBottom: '1rem' }}>
                    <span className="p-float-label">
                        <InputText id="address" name="address" value={customer.address} onChange={handleChange} />
                        <label htmlFor="address">Address</label>
                    </span>
                </div>
                <div className="p-field" style={{ marginBottom: '1rem' }}>
                    <span className="p-float-label">
                        <InputText id="location" name="location" value={customer.location} onChange={handleChange} />
                        <label htmlFor="location">Location</label>
                    </span>
                </div>
                <Button type="submit" label="Save Customer" className="p-mt-2" />
            </form>
        </Card>
    );
}

export default SaveCustomer;