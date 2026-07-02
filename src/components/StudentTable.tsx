function StudentTable({
  students,
  onDelete,
  onEdit
}) {

  const rows = [];

  for (let i = 0; i < students.length; i++) {

    rows.push(

      <tr key={students[i].id}>

        <td>{students[i].id}</td>

        <td>{students[i].name}</td>

        <td>{students[i].username}</td>

        <td>{students[i].email}</td>

        <td>{students[i].street}</td>

        <td>{students[i].city}</td>

        <td>{students[i].college}</td>

        <td>

          <button
            className="edit-btn"
            onClick={() =>
              onEdit(students[i])
            }
          >
            Edit
          </button>

          <button
            className="delete-btn"
            onClick={() =>
              onDelete(students[i].id)
            }
          >
            Delete
          </button>

        </td>

      </tr>

    );

  }

  return (

    <div className="table-container">

      <h2>Student Records</h2>

      <table>

        <thead>

          <tr>

            <th>ID</th>

            <th>Name</th>

            <th>Username</th>

            <th>Email</th>

            <th>Street</th>

            <th>City</th>

            <th>College</th>

            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {rows}

        </tbody>

      </table>

    </div>

  );

}

export default StudentTable;