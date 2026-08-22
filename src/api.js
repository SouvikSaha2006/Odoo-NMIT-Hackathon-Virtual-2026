const API_BASE = "http://localhost:5000/api";

export async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem("dayflow_token");

  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  let data = {};
  try {
    data = await response.json();
  } catch {
    data = {};
  }

  if (!response.ok) {
    throw new Error(data.error || data.message || "Something went wrong");
  }

  return data;
}

export function getUser() {
  try {
    return JSON.parse(localStorage.getItem("dayflow_user") || "null");
  } catch {
    return null;
  }
}

export function logout() {
  localStorage.removeItem("dayflow_token");
  localStorage.removeItem("dayflow_user");
  window.location.href = "/signin";
}
