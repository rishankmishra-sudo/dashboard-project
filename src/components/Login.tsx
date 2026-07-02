import { useState } from "react";
import "./Login.css";

function Login({ onLogin }) {

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  function handleLogin() {

    if (

      username === "Rishank" &&

      password === "1234"

    ) {

      onLogin();

    }

    else {

      alert("Invalid Credentials");

    }

  }

  return (

    <div className="login-container">

      <div className="login-card">

        <h1>🎓</h1>

        <h2>Student Management System</h2>

        <p>Please Login</p>

        <input

          type="text"

          placeholder="Username"

          value={username}

          onChange={(e) =>

            setUsername(e.target.value)

          }

        />

        <input

          type="password"

          placeholder="Password"

          value={password}

          onChange={(e) =>

            setPassword(e.target.value)

          }

        />

        <button

          onClick={handleLogin}

        >

          Login

        </button>

      </div>

    </div>

  );

}

export default Login;