import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api/auth",
  withCredentials: true,
});

// register
export async function register(username, email, password) {
  const res = await api.post("/register", {
    username: username.trim(),
    email,
    password,
  });
  return res.data;
}

// login
export async function login(identifier, password) {
  const value = identifier.trim();

  const data = value.includes("@")
    ? { email: value, password }
    : { username: value, password };

  const res = await api.post("/login", data);
  return res.data;
}

export async function getMe() {
  const res = await api.get("/get-me");
  return res.data;
}
