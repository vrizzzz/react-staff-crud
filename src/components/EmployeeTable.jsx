const EmployeeTable = ({ staff, removeEmployee, startEdit }) => {
  return (
    <div className="table-wrapper my-16">
      <table className="employee-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Gender</th>
            <th>Salary</th>
            <th>Department</th>
            <th>Joining Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {staff.length === 0 ? (
            <tr>
              <td colSpan="7" className="no-data">
                No employees available
              </td>
            </tr>
          ) : (
            staff.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.gender}</td>
                <td>{emp.salary}</td>
                <td>{emp.department}</td>
                <td>{emp.joiningDate}</td>

                <td className="action-buttons">
                  <button
                    className="delete-btn"
                    onClick={() => removeEmployee(emp.id)}
                  >
                    Delete
                  </button>

                  <button
                    className="edit-btn"
                    onClick={() => startEdit(emp.id)}
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;