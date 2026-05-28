const BASE_URL = "http://localhost:3000";

export async function getMonsters() {
  const res = await fetch(`${BASE_URL}/monsters`);
  return res.json();
}

export async function postMonster(monster) {
  await fetch(`${BASE_URL}/monsters`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(monster)
  });
}