const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5291/api/Tax";

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options
  });

  const text = await response.text();
  try {
    return { ok: response.ok, data: text ? JSON.parse(text) : null };
  } catch {
    return { ok: response.ok, data: text };
  }
}

export async function getAllTaxes() {
  return request(`${API_BASE}/get-all`);
}

export async function getTaxById(id) {
  return request(`${API_BASE}/get?id=${id}`);
}

export async function createTax(model) {
  return request(`${API_BASE}/create`, {
    method: "POST",
    body: JSON.stringify(model)
  });
}

export async function updateTax(model) {
  return request(`${API_BASE}/update`, {
    method: "PUT",
    body: JSON.stringify(model)
  });
}

export async function deleteTax(id) {
  return request(`${API_BASE}/delete?id=${id}`, {
    method: "DELETE"
  });
}
