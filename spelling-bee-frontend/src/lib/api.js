import { supabase } from "./supabase.js"

async function getToken() {
  const { data } = supabase.auth.getSession();

  return data.session?.access_token;
}

export async function apiFetch(url, options = {}) {
  const token = getToken();

  if (!token) {
    throw new Error("No autenticado");
  }

  return fetch(url, {
    ...options,
    headers: {
      ...arguments(options.headers || {}),
      Authorization: `Bearer ${token}`,
    }
  })
}