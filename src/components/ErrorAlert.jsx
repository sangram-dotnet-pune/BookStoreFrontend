export default function ErrorAlert({ message }) {
  return (
    <div style={alertBox}>
      <span style={icon}>⚠️</span>
      <p style={text}>{message}</p>
    </div>
  );
}

const alertBox = {
  backgroundColor: "#ffe5e5",
  borderLeft: "5px solid #d00000",
  padding: "12px 14px",
  borderRadius: 6,
  display: "flex",
  alignItems: "center",
  gap: "10px",
  marginBottom: 18,
};

const text = {
  margin: 0,
  color: "#9b0000",
  fontSize: "15px",
  fontWeight: 600,
};

const icon = {
  fontSize: "18px",
};
