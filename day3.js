const grille = require("./datas3.txt");

const hauteur = grille.length;
const largeur = grille[0].length;

let total = 0;

for (let i = 0; i < hauteur; i++) {
  for (let j = 0; j < largeur; j++) {
    for (let x = 1; i + x < hauteur && j + x < largeur; x++) {
      const hautGauche = grille[i][j];
      const hautDroite = grille[i][j + x];
      const basGauche = grille[i + x][j];
      const basDroite = grille[i + x][j + x];

      if (
        hautGauche === "#" &&
        hautDroite === "#" &&
        basGauche === "#" &&
        basDroite === "#"
      ) {
        total = total + 1;
      }
    }
  }
}

console.log(total);
