export default function Footer() {
  return (
    <div style={footerBox}>
      <small style={textStyle}>Book Store • © 2025</small>
    </div>
  );
}

const footerBox = {
  backgroundColor: "#1a1a1a",
  padding: "14px 0",
  textAlign: "center",
  marginTop: 30,
  borderTop: "2px solid #444",
};

const textStyle = {
  color: "#e0e0e0",
  fontSize: "14px",
  letterSpacing: "0.5px",
};
