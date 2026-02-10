import React, { useEffect, useState } from "react";
import {
    createEmployee,
    getEmployeeById,
    updateEmployee,
} from "../services/EmployeeService";
import 'bootstrap/dist/css/bootstrap.min.css';

function EmployeeForm({ selectedId, refresh, clearSelection }) {
    const [employee, setEmployee] = useState({
        name: "",
        email: "",
        salary: "",
    });

    useEffect(() => {
        if (selectedId) {
            getEmployeeById(selectedId).then((res) => setEmployee(res.data));
        }
    }, [selectedId]);

    const handleChange = (e) => {
        setEmployee({ ...employee, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (selectedId) {
            updateEmployee(selectedId, employee).then(() => {
                refresh();
                clearSelection();
                setEmployee({ name: "", email: "", salary: "" });
            });
        } else {
            createEmployee(employee).then(() => {
                refresh();
                setEmployee({ name: "", email: "", salary: "" });
            });
        }
    };

    return (
        <div className="card p-4 mb-4">
            <h4 className="mb-3">
                {selectedId ? "Update Employee" : "Add Employee"}
            </h4>

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <input
                        className="form-control"
                        name="name"
                        placeholder="Name"
                        value={employee.name}
                        onChange={handleChange}
                    />
                </div>

                <div className="mb-3">
                    <input
                        className="form-control"
                        name="email"
                        placeholder="Email"
                        value={employee.email}
                        onChange={handleChange}
                    />
                </div>

                <div className="mb-3">
                    <input
                        className="form-control"
                        name="salary"
                        placeholder="Salary"
                        value={employee.salary}
                        onChange={handleChange}
                    />
                </div>

                <button className="btn btn-primary">
                    {selectedId ? "Update" : "Save"}
                </button>
            </form>
        </div>
    );
}

export default EmployeeForm;
