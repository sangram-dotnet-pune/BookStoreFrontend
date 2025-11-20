import { useEffect, useState } from "react";
import { fetchBooks } from "../api/booksApi"; // changed function name
import Spinner from "../components/Spinner";
import ErrorAlert from "../components/ErrorAlert";
import BookList from "../components/BookList";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [bookData, setBookData] = useState([]);
  const [isBusy, setIsBusy] = useState(true);
  const [errMsg, setErrMsg] = useState("");
  const [logged, setLogged] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPass, setLoginPass] = useState("");

  // Load user session
  useEffect(() => {
    const isUserLogged = localStorage.getItem("isLoggedIn");

    if (isUserLogged === "true") {
      setLogged(true);
      loadBookItems();
    } else {
      setLogged(false);

      const savedUser = JSON.parse(localStorage.getItem("user"));
      if (savedUser?.email) {
        setLoginEmail(savedUser.email);
      }
    }
  }, []);

  const loadBookItems = async () => {
    try {
      setIsBusy(true);
      const res = await fetchBooks(); // changed function name
      setBookData(res);
    } catch (error) {
      setErrMsg("Unable to fetch books. Try again later.");
    } finally {
      setIsBusy(false);
    }
  };

  const loginHandler = (e) => {
    e.preventDefault();

    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
      alert("Account does not exist. Please register first.");
      return;
    }

    if (
      loginEmail === savedUser.email &&
      loginPass === savedUser.password
    ) {
     localStorage.setItem("is_user_active", "yes");

      setLogged(true);
      loadBookItems();
      alert("Login successful!");
    } else {
      alert("Incorrect credentials.");
    }
  };

  return (
    <div style={{ padding: "35px" }}>
      <h1>Book Management</h1>

      <Link to="/">
        <button style={btn}>Home</button>
      </Link>

      {isBusy && <Spinner />}
      {errMsg && <ErrorAlert message={errMsg} />}

      {!logged && (
        <form onSubmit={loginHandler} style={formBox}>
          <input
            type="email"
            value={loginEmail}
            placeholder="Email"
            onChange={(e) => setLoginEmail(e.target.value)}
            style={inputBox}
            required
          />

          <input
            type="password"
            value={loginPass}
            placeholder="Password"
            onChange={(e) => setLoginPass(e.target.value)}
            style={inputBox}
            required
          />

          <button type="submit" style={btn}>
            Sign In
          </button>
        </form>
      )}

      {logged && !isBusy && !errMsg && <BookList books={bookData} />}
    </div>
  );
}

const btn = {
  padding: "9px 18px",
  fontSize: 15,
  marginBottom: 18,
};

const formBox = {
  display: "flex",
  flexDirection: "column",
  width: 280,
  margin: "20px auto",
};

const inputBox = {
  fontSize: 15,
  padding: "9px",
  margin: "8px 0",
};
