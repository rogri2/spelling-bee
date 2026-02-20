import { supabase } from "../lib/supabase";

const API_URL = import.meta.env.VITE_API_URL;

async function fetchWithAuth(url, options = {}) {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  const token = session?.access_token;

  if (!token) throw new Error("No autenticado");

  const res = await fetch(`${API_URL}${url}`, {
    ...options,
    headers: {
      ...(options.headers || {}),
      Authorization: `Bearer ${token}`,
    }
  })

  if (!res.ok) throw new Error("Error en la peticion");

  return res.json();
}

export async function getGroups() {
  return fetchWithAuth("/groups")
}

export async function getRandomWord(groupId) {
  return fetchWithAuth(`/groups/${groupId}/random-word`);
}