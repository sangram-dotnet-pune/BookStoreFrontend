import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [newMail, setNewMail] = useState("");
  const [newPass, setNewPass] = useState("");

  const navigate = useNavigate();

  const registerUser = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "user",
      JSON.stringify({
        email: newMail,
        password: newPass,
      })
    );

    alert("Account created!");
    navigate("/login");
  };

  return (
    <div style={wrapper}>
      <h2>Register</h2>

      <form onSubmit={registerUser} style={formBox}>
        <input
          type="email"
          placeholder="Email"
          value={newMail}
          onChange={(e) => setNewMail(e.target.value)}
          style={input}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={newPass}
          onChange={(e) => setNewPass(e.target.value)}
          style={input}
          required
        />

        <button style={btn}>Create Account</button>
      </form>
    </div>
  );
}

const wrapper = {
  padding: 40,
  textAlign: "center",
};

const formBox = {
  display: "flex",
  flexDirection: "column",
  maxWidth: 280,
  margin: "auto",
};

const input = {
  padding: 10,
  margin: "10px 0",
  fontSize: 15,
};

const btn = {
  padding: "9px 20px",
  marginTop: 10,
  fontSize: 15,
};
