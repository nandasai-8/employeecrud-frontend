import React, { useEffect, useState } from "react";
import { getEmployees, deleteEmployee } from "../services/EmployeeService";
import EmployeeForm from "./EmployeeForm";
import 'bootstrap/dist/css/bootstrap.min.css';


function EmployeeList() {
    const [employees, setEmployees] = useState([]);
    const [selectedId, setSelectedId] = useState(null);

    const loadEmployees = () => {
        getEmployees().then((res) => setEmployees(res.data));
    };

    useEffect(() => {
        loadEmployees();
    }, []);

    const removeEmployee = (id) => {
        deleteEmployee(id).then(() => loadEmployees());
    };

    return (
        <div className="container mt-4">
            <EmployeeForm
                selectedId={selectedId}
                refresh={loadEmployees}
                clearSelection={() => setSelectedId(null)}
            />

            <h3 className="mb-3">Employees</h3>

            <table className="table table-bordered table-striped">
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Salary</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map((e) => (
                        <tr key={e.id}>
                            <td>{e.id}</td>
                            <td>{e.name}</td>
                            <td>{e.email}</td>
                            <td>{e.salary}</td>
                            <td>
                                <button
                                    className="btn btn-warning btn-sm me-2"
                                    onClick={() => setSelectedId(e.id)}
                                >
                                    Edit
                                </button>
                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => removeEmployee(e.id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default EmployeeList;
