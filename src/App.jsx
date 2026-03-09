import React, { useEffect, useState } from "react";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeTable from "./components/EmployeeTable";
import { ToastContainer, toast } from "react-toastify";
import "./components/employee.css"

const App = () => {
  const [staff, setStaff] = useState([]);
  const [editing, setEditing] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem("staffData")) || [];
    setStaff(storedData);
  }, []);

  useEffect(() => {
    localStorage.setItem("staffData", JSON.stringify(staff));
  }, [staff]);

  const removeEmployee = (id) => {
    const updatedList = staff.filter((emp) => emp.id !== id);
    setStaff(updatedList);
    toast.error("Employee removed");
  };

  const startEdit = (id) => {
    setEditing(true);
    setSelectedId(id);
  };

  return (
    <div className="max-w-6xl mx-auto px-6">
      <ToastContainer />

      <EmployeeForm
        staff={staff}
        setStaff={setStaff}
        editing={editing}
        setEditing={setEditing}
        selectedId={selectedId}
        setSelectedId={setSelectedId}
      />

      <EmployeeTable
        staff={staff}
        removeEmployee={removeEmployee}
        startEdit={startEdit}
      />
    </div>
  );
};

export default App;