import React, { useState, useEffect, useRef } from "react";
import CustomerService from "../service/CustomerService";
import { Dropdown } from 'primereact/dropdown';
import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { Toast } from 'primereact/toast';
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';

function DeleteCustomer() {
    const [customers, setCustomers] = useState([]);
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const toast = useRef(null);

    useEffect(() => {
        CustomerService.getAllCustomers()
            .then(res => {
                setCustomers(res.data);
            })
            .catch(error => {
                console.error("Error fetching customers: ", error);
            });
    }, []);

    const accept = () => {
        CustomerService.deleteCustomer(selectedCustomer.id)
            .then(() => {
                toast.current.show({ severity: 'success', summary: 'Success', detail: 'Customer Deleted' });
                // Remover el cliente de la lista para actualizar el dropdown
                setCustomers(customers.filter(c => c.id !== selectedCustomer.id));
                setSelectedCustomer(null);
            })
            .catch(error => {
                toast.current.show({ severity: 'error', summary: 'Error', detail: 'Could not be deleted' });
                console.error("Error deleting customer: ", error);
            });
    };

    const reject = () => {
        toast.current.show({ severity: 'warn', summary: 'Rejected', detail: 'You have rejected' });
    }

    const confirmDelete = () => {
        if (!selectedCustomer) {
            toast.current.show({ severity: 'warn', summary: 'Warning', detail: 'Please select a customer to delete' });
            return;
        }
        confirmDialog({
            message: `Are you sure you want to delete ${selectedCustomer.firstName} ${selectedCustomer.lastName}?`,
            header: 'Delete Confirmation',
            icon: 'pi pi-exclamation-triangle',
            acceptClassName: 'p-button-danger',
            accept,
            reject
        });
    };

    const customerTemplate = (option) => {
        if (!option) {
            return <span>Select a customer</span>;
        }
        return (
            <span>{`${option.firstName} ${option.lastName}`}</span>
        );
    };

    return (
        <Card title="Delete Customer">
            <Toast ref={toast} />
            <ConfirmDialog />
            <div className="p-fluid">
                <div className="p-field" style={{ marginBottom: '1rem' }}>
                    <Dropdown 
                        value={selectedCustomer} 
                        options={customers} 
                        onChange={(e) => setSelectedCustomer(e.value)} 
                        optionLabel="firstName" // Se usará para el filtrado, pero el template lo renderiza
                        placeholder="Select a Customer"
                        filter 
                        showClear
                        valueTemplate={customerTemplate}
                        itemTemplate={customerTemplate}
                        style={{ width: '100%' }}
                    />
                </div>
                <Button label="Delete" icon="pi pi-trash" className="p-button-danger" onClick={confirmDelete} />
            </div>
        </Card>
    );
}

export default DeleteCustomer;