// Penghubung ke backend Golang (REST API). Tidak memerlukan library tambahan.
const BASE = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

export const getToken = () => localStorage.getItem("token");
export const setToken = (token) =>
  token ? localStorage.setItem("token", token) : localStorage.removeItem("token");

let onUnauthorized = () => {};
export const setUnauthorizedHandler = (fn) => {
  onUnauthorized = fn;
};

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

async function request(method, path, body) {
  const headers = { "Content-Type": "application/json" };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(BASE + path, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError("Tidak dapat terhubung ke server. Pastikan backend sudah berjalan.", 0);
  }

  let data = null;
  try {
    data = await res.json();
  } catch {
    // respons tanpa isi
  }

  if (!res.ok) {
    // Token kedaluwarsa pada halaman yang butuh login
    if (res.status === 401 && !path.startsWith("/auth/") && path !== "/users/me") onUnauthorized();
    // Pesan validasi dari Go berbahasa Inggris, jadi diganti pesan umum
    const message =
      res.status === 400
        ? "Data tidak valid. Periksa kembali isian kamu."
        : data?.error || "Terjadi kesalahan pada server.";
    throw new ApiError(message, res.status);
  }
  return data;
}

export const api = {
  get: (path) => request("GET", path),
  post: (path, body) => request("POST", path, body),
  put: (path, body) => request("PUT", path, body),
  del: (path) => request("DELETE", path),
};
