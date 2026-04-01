import axios from "axios";

const API_URL = "/customers";

class CustomerService {

    getAllCustomers(){
        return axios.get(API_URL);
    }

    saveCustomer(customer){
        return axios.post(API_URL, customer);
    }

    deleteCustomer(id){
        return axios.delete(API_URL + "/" + id);
    }

    findCustomer(id){
        return axios.get(API_URL + "/" + id);
    }

}

export default new CustomerService();