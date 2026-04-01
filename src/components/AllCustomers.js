import React, {useEffect, useState} from "react";
import CustomerService from "../service/CustomerService";
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Card } from 'primereact/card';

function AllCustomers(){

    const [customers, setCustomers] = useState([]);

    useEffect(()=>{
        CustomerService.getAllCustomers()
        .then(res => {
            setCustomers(res.data);
        })
        .catch(error => {
            console.error("Error fetching customers: ", error);
            // Aquí podrías manejar el error, por ejemplo, mostrando un mensaje al usuario
        });
    },[]);

    return(
        <Card title="Customer List">
            <DataTable value={customers} paginator rows={5} rowsPerPageOptions={[5, 10, 25, 50]} tableStyle={{ minWidth: '50rem' }}
                paginatorTemplate="RowsPerPageDropdown FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink"
                currentPageReportTemplate="{first} to {last} of {totalRecords}">
                <Column field="id" header="ID" sortable></Column>
                <Column field="firstName" header="First Name" sortable></Column>
                <Column field="lastName" header="Last Name" sortable></Column>
                <Column field="address" header="Address" sortable></Column>
                <Column field="location" header="Location" sortable></Column>
            </DataTable>
        </Card>
    )
}

export default AllCustomers;
