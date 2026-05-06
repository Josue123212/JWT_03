const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

async function parseError(response) {
  const contentType = response.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    const data = await response.json();
    return data.message || "Ocurrió un error en la solicitud.";
  }

  const text = await response.text();
  return text || "Ocurrió un error en la solicitud.";
}

export async function loginUser(username, password) {
  const response = await fetch(`${API_URL}/auth/signin`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    throw new Error(await parseError(response));
  }

  return response.json();
}

export async function getUserBoard(token) {
  const response = await fetch(`${API_URL}/test/user`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(await parseError(response));
  }

  return response.text();
}
