const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export async function loginAdmin(email: string, password: string) {
  if (!API_BASE_URL) {
    throw new Error("API URL is not configured.");
  }

  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      typeof data.message === "string"
        ? data.message
        : "Login failed. Please try again.",
    );
  }

  return data;
}
