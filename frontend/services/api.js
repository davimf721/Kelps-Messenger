export const API_URL = "http://localhost:3000"; // altere para o endereço do seu backend

export async function apiPost(endpoint, data) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data)
  });

  if (!response.ok) {
    throw new Error("Erro de requisição");
  }

  return response.json();
}
