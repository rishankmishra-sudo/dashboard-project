import students from "./data/students.json";
import { StudentModel } from "./models/StudentModel";
import StudentTable from "./components/StudentTable";
import Login from "./components/Login";
import { useState } from "react";
import "./App.css";

function App() {

  const [loggedIn, setLoggedIn] = useState(false);

  const initialStudents = [];

  for (let i = 0; i < students.length; i++) {
    initialStudents.push(
      new StudentModel(students[i])
    );
  }

  const [studentList, setStudentList] =
    useState(initialStudents);

  const [searchText, setSearchText] =
    useState("");

  const [name, setName] =
    useState("");

  const [username, setUsername] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [street, setStreet] =
    useState("");

  const [city, setCity] =
    useState("");

  const [college, setCollege] =
    useState("");

  const [editId, setEditId] =
    useState(null);

  function deleteStudent(id) {

    setStudentList(

      studentList.filter(

        student => student.id !== id

      )

    );

  }

  function addStudent() {

    const newStudent = {

      id: studentList.length + 1,

      name,

      username,

      email,

      address: {

        street,

        city

      },

      college: {

        name: college

      }

    };

    const modelStudent =
      new StudentModel(newStudent);

    setStudentList([

      ...studentList,

      modelStudent

    ]);

    clearForm();

  }

  function editStudent(student) {

    setEditId(student.id);

    setName(student.name);

    setUsername(student.username);

    setEmail(student.email);

    setStreet(student.street);

    setCity(student.city);

    setCollege(student.college);

  }

  function saveStudent() {

    const updatedStudent =
      new StudentModel({

        id: editId,

        name,

        username,

        email,

        address: {

          street,

          city

        },

        college: {

          name: college

        }

      });

    setStudentList(

      studentList.map(

        student =>

          student.id === editId

            ? updatedStudent

            : student

      )

    );

    setEditId(null);

    clearForm();

  }

  function clearForm() {

    setName("");

    setUsername("");

    setEmail("");

    setStreet("");

    setCity("");

    setCollege("");

  }

  const filteredStudents =

    studentList.filter(

      student =>

        student.name

          .toLowerCase()

          .includes(

            searchText.toLowerCase()

          )

    );

      if (!loggedIn) {

    return (

      <Login

        onLogin={() =>

          setLoggedIn(true)

        }

      />

    );

  }

  return (

    <div className="app">

      <div className="header">

        <h1>🎓 Student Management System</h1>

        <p>Student Management Dashboard</p>

      </div>

      <div className="cards">

        <div className="card">

          <h2>{studentList.length}</h2>

          <p>Total Students</p>

        </div>

        <div className="card">

          <h2>

            {

              new Set(

                studentList.map(

                  student => student.college

                )

              ).size

            }

          </h2>

          <p>Total Colleges</p>

        </div> 

        <div className="card">

          <h2>

            {

              new Set(

                studentList.map(

                  student => student.city

                )

              ).size

            }
                 
          </h2>
                              
          <p>Total Cities</p>

        </div>

      </div>

      <input

        className="search"

        type="text"

        placeholder="🔍 Search Student"

        value={searchText}

        onChange={(e) =>

          setSearchText(e.target.value)

        }

      />

      <StudentTable

        students={filteredStudents}

        onDelete={deleteStudent}

        onEdit={editStudent}

      />

      <div className="form">

        <h2>

          {

            editId === null

            ?

            "Add Student"

            :

            "Edit Student"

          }

        </h2>

        <input

          type="text"

          placeholder="Name"

          value={name}

          onChange={(e) =>

            setName(e.target.value)

          }

        />

        <input

          type="text"

          placeholder="Username"

          value={username}

          onChange={(e) =>

            setUsername(e.target.value)

          }

        />

        <input

          type="email"

          placeholder="Email"

          value={email}

          onChange={(e) =>

            setEmail(e.target.value)

          }

        />

        <input

          type="text"

          placeholder="Street"

          value={street}

          onChange={(e) =>

            setStreet(e.target.value)

          }

        />

        <input

          type="text"

          placeholder="City"

          value={city}

          onChange={(e) =>

            setCity(e.target.value)

          }

        />

        <input

          type="text"

          placeholder="College"

          value={college}

          onChange={(e) =>

            setCollege(e.target.value)

          }

        />

        {

          editId === null

          ?

          (

            <button

              onClick={addStudent}

            >

              Add Student

            </button>

          )

          :

          (

            <button

              onClick={saveStudent}

            >

              Save Student

            </button>

          )

        }

      </div>

    </div>

  );

}

export default App;