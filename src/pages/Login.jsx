import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [userMail, setUserMail] = useState("");
  const [userPass, setUserPass] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser?.email) {
      setUserMail(savedUser.email);
    }
  }, []);

  const submitLogin = (e) => {
    e.preventDefault();
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
      return alert("Please register first!");
    }

    if (
      userMail === savedUser.email &&
      userPass === savedUser.password
    ) {
      localStorage.setItem("isLoggedIn", "true");
      alert("Logged in!");
      navigate("/dashboard");
    } else {
      alert("Incorrect email or password");
    }
  };

  return (
    <div style={page}>
      <h2>Login</h2>

      <form onSubmit={submitLogin} style={form}>
        <input
          type="email"
          placeholder="Email"
          value={userMail}
          onChange={(e) => setUserMail(e.target.value)}
          style={input}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={userPass}
          onChange={(e) => setUserPass(e.target.value)}
          style={input}
          required
        />

        <button style={btn}>Login</button>
      </form>
    </div>
  );
}

const page = {
  padding: 40,
  textAlign: "center",
};

const form = {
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
  fontSize: 15,
};
