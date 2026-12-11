const lettres = require("./datas2.txt");

const couleurs = { r: 0, o: 1, y: 2, g: 3, b: 4, v: 5 };

let position = 0;
let total = 0;

for (let i = 0; i < lettres.length; i++) {
  const cible = couleurs[lettres[i]];

  let distance = cible - position;
  if (distance <= 0) {
    distance = distance + 6;
  }

  total = total + distance;
  position = cible;
}

console.log(total);
