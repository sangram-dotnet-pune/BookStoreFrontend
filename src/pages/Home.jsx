import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={container}>
      <h1>Book Store Portal</h1>
      <p>Explore, Learn & Grow</p>

      <Link to="/register">
        <button style={btn}>Register</button>
      </Link>

      <Link to="/login">
        <button style={btn}>Login</button>
      </Link>

      <Link to="/dashboard">
        <button style={btn}>Dashboard</button>
      </Link>
    </div>
  );
}

const container = {
  padding: 40,
  textAlign: "center",
};

const btn = {
  padding: "10px 22px",
  margin: "8px",
  fontSize: 15,
};
