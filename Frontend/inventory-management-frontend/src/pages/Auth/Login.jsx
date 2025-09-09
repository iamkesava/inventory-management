import React from "react";
import logo from "../../assets/logo.jpg";

const Login = ({ onLoginSuccess }) => {
  const styles = {
    container: {
      minHeight: "100vh",       // ✅ full screen height
      width: "100vw",           // ✅ full screen width
      display: "flex",
      flexDirection: "column",  // stack vertically
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#060821",
      fontFamily: "Arial, sans-serif",
      margin: 0,                // ✅ prevent body margin issues
      padding: "1rem",
      boxSizing: "border-box",
    },
    card: {
      background: "#6F6F6F",
      padding: "6rem",
      borderRadius: "12px",
      width: "30%",
      minWidth: "350px",
      maxWidth: "700px",
      boxShadow: "0 6px 15px rgba(0,0,0,0.25)",
      marginTop: "1rem",
    },
    inputGroup: {
      display: "flex",
      alignItems: "center",
      marginBottom: "1.2rem",
    },
    label: {
      flex: "0 0 140px",
      fontWeight: "bold",
      fontSize: "1rem",
      backgroundColor: "#001f3f",
      color: "white",
      padding: "10px",
      borderRadius: "6px",
      textAlign: "center",
    },
    input: {
      flex: "1",
      padding: "14px",
      border: "1px solid #aaa",
      borderRadius: "8px",
      outline: "none",
      fontSize: "1rem",
      boxSizing: "border-box",
      backgroundColor: "white",
    },
    buttonContainer: {
      display: "flex",
      justifyContent: "center",
      marginTop: "1.5rem",
    },
    button: {
      width: "40%",
      padding: "15px",
      backgroundColor: "#001f3f",
      color: "white",
      border: "none",
      borderRadius: "8px",
      fontWeight: "bold",
      cursor: "pointer",
      fontSize: "1.1rem",
    },
  };

  const handleLogin = () => {
    onLoginSuccess();
  };

  return (
    <div style={styles.container}>
      {/* Logo Above Card */}
      <img src={logo} alt="App Logo" width="200" />

      <div style={styles.card}>
        {/* Email */}
        <div style={styles.inputGroup}>
          <label htmlFor="email" style={styles.label}>
            Email ID
          </label>
          <input
            type="email"
            id="email"
            placeholder="Enter your email"
            style={styles.input}
          />
        </div>

        {/* Password */}
        <div style={styles.inputGroup}>
          <label htmlFor="password" style={styles.label}>
            Password
          </label>
          <input
            type="password"
            id="password"
            placeholder="Enter your password"
            style={styles.input}
          />
        </div>

        {/* Button */}
        <div style={styles.buttonContainer}>
          <button
            style={styles.button}
            onClick={handleLogin}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#003366")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#001f3f")}
          >
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
