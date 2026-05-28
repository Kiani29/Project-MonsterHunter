import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

import {
  Monster,
  FlyingWyvern,
  BirdWyvern,
  FangedWyvern,
  BruteWyvern,
  PiscineWyvern,
  ElderDragon,
  Leviathan,
  FangedBeast,
  Temnoceran,
  Neopteron,
  Amphibian
} from "./Monster.js";

let monsters = [
  new FlyingWyvern("Rathalos", ["Fire", "Poison"], 6, "https://www.nicepng.com/png/full/441-4418400_main-objective-monster-hunter-world-rathalos-symbol.png"),
  new FlyingWyvern("Rathian", ["Fire", "Poison"], 5, "https://static.wikia.nocookie.net/monsterhunter/images/3/32/MHW-Rathian_Icon.png/revision/latest?cb=20210724202821"),
  new BirdWyvern("Pukei-Pukei", ["Poison"], 4, "https://static.wikia.nocookie.net/mogapedia/images/0/08/MHWI-Pukei-Pukei_Icon.png/revision/latest?cb=20180129200006&path-prefix=fr"),
  new FangedWyvern("Tobi-Kadachi", ["Thunder"], 5, "https://static.wikia.nocookie.net/monsterhunter/images/c/cf/MHW-Tobi-Kadachi_Icon.png/revision/latest?cb=20210724010601"),
  new BruteWyvern("Brachydios", ["Blast"], 7, "https://static.wikia.nocookie.net/monsterhunter/images/6/66/MHWI-Brachydios_Icon.png/revision/latest?cb=20210724011733"),
  new PiscineWyvern("Jyuratodus", ["Water"], 4, "https://static.wikia.nocookie.net/monsterhunter/images/d/da/MHW-Jyuratodus_Icon.png/revision/latest?cb=20210724005639"),
  new Leviathan("Lagiacrus", ["Thunder"], 7, "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6e7189d1-a96d-44bd-a239-16a92e28af01/dderza2-30ef9855-0e8c-4ee8-adfb-33ef1f271585.png/v1/fill/w_1280,h_1280/lagiacrus_icon_by_r_heinart_dderza2-fullview.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTI4MCIsInBhdGgiOiIvZi82ZTcxODlkMS1hOTZkLTQ0YmQtYTIzOS0xNmE5MmUyOGFmMDEvZGRlcnphMi0zMGVmOTg1NS0wZThjLTRlZTgtYWRmYi0zM2VmMWYyNzE1ODUucG5nIiwid2lkdGgiOiI8PTEyODAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.ReNRrhTHwBcRxlNL-1dVagCJJDK8lL5hrWvXjhOiLxU"),
  new FangedBeast("Rajang", ["Thunder"], 9, "https://static.wikia.nocookie.net/monsterhunter/images/f/fc/MHWI-Rajang_Icon.png/revision/latest?cb=20210724012204"),
  new ElderDragon("Nergigante", ["None"], 10, "https://static.wikia.nocookie.net/monsterhunter/images/4/4c/MHW-Nergigante_Icon.png/revision/latest?cb=20210724010228"),
  new BruteWyvern("Deviljho", ["Dragon", "Defence Down"], 9, "https://static.wikia.nocookie.net/monsterhunter/images/9/91/MHW-Deviljho_Icon.png/revision/latest?cb=20210724004937"),
  new ElderDragon("Kirin", ["Thunder"], 8, "https://static.wikia.nocookie.net/monsterhunter/images/8/81/MHW-Kirin_Icon.png/revision/latest?cb=20210724000855"),
  new Temnoceran("Nerscylla", ["Poison", "Sleep", "Webbed"], 4, "https://static.wikia.nocookie.net/monsterhunter/images/0/02/MHWilds-Nerscylla_icon.png/revision/latest?cb=20250313213208"),
  new Neopteron("Seltas", ["Defence Down"], 3, "https://monsterhunterwiki.org/images/4/41/MHST2-Seltas_Icon.png"),
  new FangedWyvern("Zinogre", ["Thunder"], 7, "https://monsterhunterworld.wiki.fextralife.com/file/Monster-Hunter-World/mhwi-zinogre_icon.png"),
  new FlyingWyvern("Nargacuga", ["Bleed"], 6, "https://static.wikia.nocookie.net/monsterhunter/images/b/ba/MHWI-Nargacuga_Icon.png/revision/latest?cb=20210724012047"),
  new FangedWyvern("Odogaron", ["Bleed"], 5, "https://static.wikia.nocookie.net/monsterhunter/images/f/fd/MHW-Odogaron_Icon.png/revision/latest?cb=20210724010311"),
  new Amphibian("Tetsucabra", ["Fatigue"], 4, "https://static.wikia.nocookie.net/fanonmonsterhunter/images/c/c9/Tetsucabra_Icon_by_Jeremiah_V10.png/revision/latest/scale-to-width-down/250?cb=20221109203631")
];

app.get("/monsters", (req, res) => {
    res.json(monsters);
});
app.post("/monsters", (req, res) =>{
    const newMonster = {
  name: req.body.name,
  classification: req.body.classification,
  elements: req.body.elements,
  dangerLevel: req.body.dangerLevel,
  imageUrl: req.body.imageUrl
};

    monsters.push(newMonster);

    res.json(newMonster);
})
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});