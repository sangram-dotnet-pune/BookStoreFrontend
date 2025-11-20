import axios from "axios";

const API = "https://localhost:7077/api/Books"; 


export const fetchBooks = async () => {
  const res = await axios.get(API);
  return res.data;
};
