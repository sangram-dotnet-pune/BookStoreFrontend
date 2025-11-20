import { Link } from "react-router-dom";

export default function Header() {
  return (
    <div style={topBar}>
      <div style={brand}>📚 Book Store</div>

      <div style={navMenu}>
        <Link to="/" style={navItem}>Home</Link>
        <Link to="/dashboard" style={navItem}>Dashboard</Link>
      </div>
    </div>
  );
}

const topBar = {
  backgroundColor: "#1c1c1c",
  padding: "12px 24px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  borderBottom: "2px solid #444",
};

const brand = {
  fontSize: "22px",
  fontWeight: "bold",
  color: "#f0f0f0",
};

const navMenu = {
  display: "flex",
  gap: "18px",
};

const navItem = {
  color: "#eaeaea",
  textDecoration: "none",
  fontSize: "15px",
  fontWeight: 500,
};
