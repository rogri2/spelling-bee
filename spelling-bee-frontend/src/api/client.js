const API_URL = import.meta.env.VITE_API_URL;

export async function getGroups() {
  const res = await fetch(`${API_URL}/groups`);

  return res.json();
}

export async function getRandomWord(groupId) {
  const res = await fetch(`${API_URL}/groups/${groupId}/random-word`);

  return res.json();
}