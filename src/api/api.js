import { auth } from "../firebase/firebase.init";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

// difference between the server clock and this computer's clock
let clockOffset = 0;
export const serverNow = () => Date.now() + clockOffset;

export const api = async (path, { method = "GET", body } = {}) => {
  const headers = {};
  if (body) headers["content-type"] = "application/json";
  if (auth.currentUser) {
    headers.authorization = `Bearer ${await auth.currentUser.getIdToken()}`;
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const time = Number(res.headers.get("X-Server-Time"));
  if (time) clockOffset = time - Date.now();

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Something went wrong");
  return data;
};
