import { API_BASE_URL } from '../config/api';

export async function analyzeComment(text) {
  const res = await fetch(`${API_BASE_URL}/analyze`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text }),
  });

  if (!res.ok) {
    throw new Error(`Analysis failed with status ${res.status}`);
  }

  return res.json();
}