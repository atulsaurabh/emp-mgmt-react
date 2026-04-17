import axios from "axios";


const BASE_URL = "/api/employeemanagement"

export const createEmployee = async (employee) => {
    try {
        const response = await axios.post(`${BASE_URL}/employee`, employee);
        return response.data;
    } catch (error) {
        console.log('Error ', error);
        throw error;
    }
}

export const deleteEmployee = async (employeeId) => {
    const response = await axios.delete(`${BASE_URL}/employee/${employeeId}`);
    return response;
}

export const fetchEmployees = async (page = 0, size = 10) => {
    try {
        const response = await axios.get(`${BASE_URL}/employee/data`, {
            params: { page, size }
        });
        return response.data;
    } catch (error) {
        console.log('Error ', error);
    }
}

export const performLogin = async (request, headers = {}) =>
{
    try
    {
        const response = await axios.post(`${BASE_URL}/login`, request, {headers});
        return response.data;
    }
    catch (error)
    {
        console.log('Error ', error)
    }
}