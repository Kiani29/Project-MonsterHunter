import './style.css'
document.querySelector("#app").innerHTML = `
  <form id="monster-form">
    <input type="text" id="name" placeholder="Monster Name">
    <input type="text" id="classification" placeholder="Classification">
    <input type="text" id="element" placeholder="Element">
    <input type="number" id="dangerLevel" placeholder="Danger Level">
    <input type="text" id="imageUrl" placeholder="Image URL">
    <button type="submit">Add Monster</button>
  </form>

  <select id="filter">
    <option value="all">All</option>
    <option value="Flying Wyvern">Flying Wyvern</option>
    <option value="Bird Wyvern">Bird Wyvern</option>
    <option value="Fanged Wyvern">Fanged Wyvern</option>
    <option value="Brute Wyvern">Brute Wyvern</option>
    <option value="Piscine Wyvern">Piscine Wyvern</option>
    <option value="Fanged Beast">Fanged Beast</option>
    <option value="Temnoceran">Temnoceran</option>
    <option value="Leviathan">Leviathan</option>
    <option value="Elder Dragon">Elder Dragon</option>
    <option value="Amphibian">Amphibian</option>
    <option value="Neopteron">Neopteron</option>
  </select>

  <div id="monster-list"></div>
`;
const list = document.querySelector("#monster-list");
let allMonsters = [];
async function loadMonsters() {
  const res = await fetch("http://localhost:3000/monsters");
  const monsters = await res.json();

  allMonsters = monsters.filter(m => m && m.name);
renderMonsters(allMonsters);
  console.log(allMonsters);
}
function renderMonsters(monsters) {
  console.log("RENDERING:", monsters);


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
const form = document.querySelector("#monster-form");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const monster = {
    name: document.querySelector("#name").value,
    classification: document.querySelector("#classification").value,
    elements: document.querySelector("#element").value
  .split(",")
  .map(e => e.trim()),
    dangerLevel: Number(document.querySelector("#dangerLevel").value),
    imageUrl: document.querySelector("#imageUrl").value
  };

  await fetch("http://localhost:3000/monsters", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(monster)
  });

  loadMonsters();
  form.reset();
});
document.querySelector("#filter").addEventListener("change", (e) => {
  const value = e.target.value;

  if (value === "all") {
    renderMonsters(allMonsters);
  } else {
    renderMonsters(
      allMonsters.filter(m => m.classification === value)
    );
  }
});
await loadMonsters();