import React, { useState, useRef } from "react";
import CustomerService from "../service/CustomerService";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { Toast } from 'primereact/toast';

function FindCustomer() {
    const [id, setId] = useState("");
    const [customer, setCustomer] = useState(null);
    const toast = useRef(null);

    const findCustomer = () => {
        if (!id) {
            toast.current.show({ severity: 'warn', summary: 'Warning', detail: 'Please enter a Customer ID' });
            return;
        }
        CustomerService.findCustomer(id)
            .then(res => {
                setCustomer(res.data);
            })
            .catch(error => {
                toast.current.show({ severity: 'error', summary: 'Error', detail: 'Customer not found' });
                setCustomer(null);
                console.error("Error finding customer: ", error);
            });
    };

    return (
        <Card title="Find Customer">
            <Toast ref={toast} />
            <div className="p-fluid">
                <div className="p-field" style={{ marginBottom: '1rem' }}>
                    <span className="p-float-label">
                        <InputText id="findId" value={id} onChange={(e) => setId(e.target.value)} keyfilter="int" />
                        <label htmlFor="findId">Customer ID</label>
                    </span>
                </div>
                <Button label="Search" icon="pi pi-search" onClick={findCustomer} />
            </div>

            {customer && (
                <Card title="Customer Details" style={{ marginTop: '2em' }}>
                    <p><strong>ID:</strong> {customer.id}</p>
                    <p><strong>Name:</strong> {customer.firstName}</p>
                    <p><strong>Last Name:</strong> {customer.lastName}</p>
                    <p><strong>Address:</strong> {customer.address}</p>
                    <p><strong>Location:</strong> {customer.location}</p>
                </Card>
            )}
        </Card>
    );
}

export default FindCustomer;