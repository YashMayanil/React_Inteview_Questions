import React, { useState, useEffect } from "react";

const App = () => {
  // toggle between login & register
  const [isLoginMode, setIsLoginMode] = useState(false);

  // authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // form data
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  // check if already logged in (persistence)
  useEffect(() => {
    const auth = localStorage.getItem("isAuth");
    if (auth === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  // input handler
  function formHandler(e) {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  }

  // REGISTER
  function handleSubmit() {
    const { name, email, password } = formData;

    if (!name || !email || !password) {
      return alert("All fields are required...");
    }

    localStorage.setItem("user", JSON.stringify(formData));
    alert("User registered successfully!");

    setFormData({
      name: "",
      email: "",
      password: "",
    });

    setIsLoginMode(true); // switch to login
  }

  // LOGIN
  function handleLogIn() {
    const storedData = JSON.parse(localStorage.getItem("user"));

    if (!storedData) {
      return alert("No user found, please register...");
    }

    if (
      storedData.email === formData.email &&
      storedData.password === formData.password
    ) {
      alert(`Welcome back ${storedData.name}`);
      setIsAuthenticated(true);
      localStorage.setItem("isAuth", "true");
    } else {
      alert("Invalid credentials");
    }
  }

  // LOGOUT
  function handleLogout() {
    setIsAuthenticated(false);
    localStorage.removeItem("isAuth");

    setFormData({
      name: "",
      email: "",
      password: "",
    });
  }

  // 🔐 AUTHENTICATED SCREEN
  if (isAuthenticated) {
    const user = JSON.parse(localStorage.getItem("user"));

    return (
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        <h1>Welcome {user?.name} 🎉</h1>
        <button onClick={handleLogout}>Logout</button>
      </div>
    );
  }

  // 📝 FORM UI
  return (
    <div style={{ width: "300px", margin: "50px auto" }}>
      <h2>{isLoginMode ? "Login" : "Register"}</h2>

      {!isLoginMode && (
        <input
          type="text"
          name="name"
          value={formData.name}
          placeholder="Enter name"
          onChange={formHandler}
        />
      )}

      <br /><br />

      <input
        type="email"
        name="email"
        value={formData.email}
        placeholder="Enter email"
        onChange={formHandler}
      />

      <br /><br />

      <input
        type="password"
        name="password"
        value={formData.password}
        placeholder="Enter password"
        onChange={formHandler}
      />

      <br /><br />

      <button onClick={isLoginMode ? handleLogIn : handleSubmit}>
        {isLoginMode ? "Login" : "Register"}
      </button>

      <p
        onClick={() => setIsLoginMode(!isLoginMode)}
        style={{ cursor: "pointer", marginTop: "10px" }}
      >
        {isLoginMode
          ? "Don't have an account? Register"
          : "Already have an account? Login"}
      </p>
    </div>
  );
};

export default App;