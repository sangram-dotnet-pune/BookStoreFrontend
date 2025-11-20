export default function Spinner() {
  return (
    <div style={wrap}>
      <div style={loader}></div>
      <p style={text}>Please wait...</p>
    </div>
  );
}

const wrap = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  marginTop: 20,
};

const loader = {
  width: 28,
  height: 28,
  border: "4px solid #ccc",
  borderTop: "4px solid #333",
  borderRadius: "50%",
  animation: "spin 1s linear infinite",
};

const text = {
  marginTop: 10,
  fontSize: 16,
  color: "#444",
};
