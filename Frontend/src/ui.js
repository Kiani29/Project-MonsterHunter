export function renderMonsters(monsters, list) {
  list.innerHTML = "";

  monsters.forEach(m => {
    const card = document.createElement("div");
    card.className = "monster-card";

    const elementBadges = m.elements?.length
      ? m.elements.map(el => `<span class="badge">${el}</span>`).join("")
      : `<span class="badge">None</span>`;

    card.innerHTML = `
      <img src="${m.imageUrl || "https://via.placeholder.com/200"}" class="monster-img">

      <h2>${m.name}</h2>
      <p>${m.classification}</p>

      <div class="badges">${elementBadges}</div>

      <p>Danger Level: ${m.dangerLevel}</p>
    `;

    list.appendChild(card);
  });
}