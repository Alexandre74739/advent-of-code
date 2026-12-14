const grille = require("./datas9.txt");

const formes = { "|": "HB", "-": "GD", F: "DB", 7: "GB", L: "HD", J: "HG" };
const couts = { "|": 2, "-": 3, F: 5, 7: 7, L: 11, J: 13 };
const dirs = [
  [-1, 0, "H", "B"],
  [0, 1, "D", "G"],
  [1, 0, "B", "H"],
  [0, -1, "G", "D"],
];

const hauteur = grille.length;
const largeur = grille[0].length;

const cases = [];
for (let i = 0; i < hauteur; i++) {
  cases.push([]);
  for (let j = 0; j < largeur; j++) {
    if (grille[i][j] === ".") {
      cases[i].push(["|", "-", "F", "7", "L", "J"]);
    } else {
      cases[i].push([grille[i][j]]);
    }
  }
}

function possible(i, j, forme) {
  for (const [di, dj, cote, oppose] of dirs) {
    const relie = formes[forme].includes(cote);
    const voisin = grille[i + di] && grille[i + di][j + dj];

    if (!voisin || voisin === "#") {
      if (relie) return false;
      continue;
    }

    let ok = false;
    for (const autre of cases[i + di][j + dj]) {
      if (formes[autre].includes(oppose) === relie) ok = true;
    }
    if (!ok) return false;
  }
  return true;
}

let change = true;
while (change) {
  change = false;
  for (let i = 0; i < hauteur; i++) {
    for (let j = 0; j < largeur; j++) {
      if (grille[i][j] !== ".") continue;

      const reste = [];
      for (const forme of cases[i][j]) {
        if (possible(i, j, forme)) reste.push(forme);
      }

      if (reste.length < cases[i][j].length) {
        cases[i][j] = reste;
        change = true;
      }
    }
  }
}

let total = 0;
for (let i = 0; i < hauteur; i++) {
  for (let j = 0; j < largeur; j++) {
    const forme = cases[i][j][0];
    if (cases[i][j].length === 1 && forme !== "#") {
      total = total + couts[forme] * (1 + i + 1000 * j);
    }
  }
}

console.log(total);
