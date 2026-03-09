import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import "./employee.css"

const EmployeeForm = ({
  staff,
  setStaff,
  editing,
  setEditing,
  selectedId,
  setSelectedId,
}) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    gender: "",
    salary: "",
    department: "",
    joiningDate: "",
  });

  const [formError, setFormError] = useState({});

  useEffect(() => {
    if (editing && selectedId) {
      const employee = staff.find((e) => e.id === selectedId);
      if (employee) setFormData(employee);
    }
  }, [editing, selectedId, staff]);

  const handleChange = (e) => {
    const key = e.target.name || e.target.id;

    setFormData({
      ...formData,
      [key]: e.target.value,
    });

    setFormError({
      ...formError,
      [key]: false,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailPattern =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    let errors = {};

    if (!formData.name.trim()) errors.name = true;
    if (!emailPattern.test(formData.email)) errors.email = true;
    if (!formData.gender) errors.gender = true;
    if (!formData.department) errors.department = true;
    if (!formData.joiningDate) errors.joiningDate = true;
    if (!formData.salary || Number(formData.salary) < 1000)
      errors.salary = true;

    setFormError(errors);

    if (Object.keys(errors).length > 0) return;

    if (editing) {
      const updated = staff.map((emp) =>
        emp.id === selectedId ? { ...formData, id: selectedId } : emp
      );

      setStaff(updated);
      setEditing(false);
      setSelectedId(null);

      toast.success("Employee updated");
    } else {
      setStaff([
        ...staff,
        { ...formData, id: Date.now() },
      ]);

      toast.success("Employee added");
    }

    setFormData({
      name: "",
      email: "",
      gender: "",
      salary: "",
      department: "",
      joiningDate: "",
    });
  };

  return (
    <>
      <h1 className="text-3xl text-center font-semibold my-10">
        Staff Management System 🧑‍💼💼
      </h1>

      <form
        onSubmit={handleSubmit}
        className="max-w-lg mx-auto bg-white shadow-lg p-8 rounded-xl space-y-5 yellow-form"
      >
        <input
          type="text"
          id="name"
          placeholder="Employee Name"
          value={formData.name}
          onChange={handleChange} style={{backgroundColor : "#FCDB5A"}}
          className={`w-full border p-2 rounded ${formError.name ? "border-red-500" : "border-none"
            }`}
        />

        <input
          type="email"
          id="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange} style={{backgroundColor : "#FCDB5A"}}
          className={`w-full border p-2 rounded ${formError.email ? "border-red-500" : "border-none"
            }`}
        />

        <div className="flex gap-6">
          <label>
            <input
              type="radio"
              name="gender"
              value="Male"
              checked={formData.gender === "Male"}
              onChange={handleChange} className="mx-1"
            />
            Male
          </label>

          <label>
            <input
              type="radio"
              name="gender"
              value="Female"
              checked={formData.gender === "Female"}
              onChange={handleChange}
              style={{backgroundColor : "#FCDB5A", 
                color:"#ABA3AF"
              }} className="mx-1"
            />
            Female
          </label>
        </div>

        <input
          type="number"
          id="salary"
          placeholder="Salary"
          value={formData.salary}
          onChange={handleChange} style={{backgroundColor : "#FCDB5A"}}
          className={`w-full border p-2 rounded ${formError.salary ? "border-red-500" : "border-none"
            }`}
        />

        <select
          id="department"
          value={formData.department}
          onChange={handleChange} style={{backgroundColor : "#FCDB5A"}}
          className="w-full border-none p-2 rounded dept-select"
        >
          <option value="">Select Department</option>
          <option value="IT">IT</option>
          <option value="Sales">Sales</option>
          <option value="Finance">Finance</option>
          <option value="Management">Management</option>
        </select>

        <input
          type="date"
          id="joiningDate"
          value={formData.joiningDate}
          onChange={handleChange} style={{backgroundColor : "#FCDB5A"}}
          className="w-full border-none p-2 rounded"
        />

        <button
          className={`w-full py-2 text-white rounded-lg ${editing ? "bg-green-600" : "bg-black"
            }`}
        >
          {editing ? "Update Employee" : "Add Employee"}
        </button>
      </form>
    </>
  );
};

export default EmployeeForm;