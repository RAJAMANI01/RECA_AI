import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

export function getStoredUser() {
  try {
    const raw =
      localStorage.getItem("recai_user") ||
      localStorage.getItem("recai_demo_user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function getStoredResumeId() {
  const id = localStorage.getItem("recai_resume_id");
  return id ? Number(id) : null;
}

export default API;