import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import EmployeeTable from "../components/EmployeeTable";
import { fetchEmployees } from "../services/api.js";

export default function Dashboard() {
  const { state } = useLocation();
  const loginData = state?.data;
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetchEmployees(0, 10).then(data => {
      if (data?.content) {
        setEmployees(data.content);
      }
    });
  }, []);

  return <EmployeeTable data={employees} />;
}