const id = require("./datas1.txt");

const compte = {};

for (let i = 0; i < id.length; i++) {
  const n = id[i];
  if (compte[n]) {
    compte[n] = compte[n] + 1;
  } else {
    compte[n] = 1;
  }
}

const top = Object.entries(compte).sort((a, b) => b[1] - a[1]);
const reponse = top[0][0] * top[1][0] * top[2][0];

console.log(reponse);
