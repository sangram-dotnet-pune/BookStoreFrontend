export default function BookList({ books }) {
  return (
    <div style={wrapper}>
      {books.map((item) => (
        <BookCard key={item.id} data={item} />
      ))}
    </div>
  );
}

function BookCard({ data }) {
  return (
    <div style={box}>
      <h2 style={{ marginBottom: 8 }}>{data.name}</h2>
      <p style={info}>{data.description}</p>

      <div style={metaRow}>
        <span>Price:</span>
        <strong>₹{data.price}</strong>
      </div>

      <div style={metaRow}>
        <span>Available:</span>
        <strong>{data.quantity}</strong>
      </div>
    </div>
  );
}

const wrapper = {
  display: "flex",
  flexWrap: "wrap",
  gap: "18px",
  justifyContent: "flex-start",
};

const box = {
  width: 240,
  padding: "12px 16px",
  border: "1px solid #b9b9b9",
  borderRadius: 10,
  background: "#fafafa",
};

const info = {
  fontSize: 14,
  marginBottom: 10,
  color: "#444",
};

const metaRow = {
  display: "flex",
  justifyContent: "space-between",
  marginTop: 4,
};
