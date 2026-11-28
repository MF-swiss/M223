export const API_URL = "http://localhost:8080/api";

export async function apiFetch(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, options);

  if (!response.ok) {
    throw new Error("Request failed");
  }

  return response.json();
}