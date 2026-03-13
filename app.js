function createMatrix() {

let size = document.getElementById("size").value;
let container = document.getElementById("matrixContainer");

container.innerHTML = "";

for (let i = 0; i < size; i++) {

let row = document.createElement("div");

for (let j = 0; j <= size; j++) {

let input = document.createElement("input");
input.type = "number";
input.value = 0;
input.id = "a" + i + j;

row.appendChild(input);
}

container.appendChild(row);
}
}

function solveSystem() {

let size = document.getElementById("size").value;
let matrix = [];

for (let i = 0; i < size; i++) {

matrix[i] = [];

for (let j = 0; j <= size; j++) {

matrix[i][j] = parseFloat(document.getElementById("a"+i+j).value);
}
}

for (let i = 0; i < size; i++) {

let pivot = matrix[i][i];

for (let j = 0; j <= size; j++) {
matrix[i][j] = matrix[i][j] / pivot;
}

for (let k = 0; k < size; k++) {

if (k != i) {

let factor = matrix[k][i];

for (let j = 0; j <= size; j++) {

matrix[k][j] = matrix[k][j] - factor * matrix[i][j];
}
}
}
}

let resultText = "";

for (let i = 0; i < size; i++) {

resultText += "x" + (i+1) + " = " + matrix[i][size].toFixed(3) + "<br>";
}

document.getElementById("result").innerHTML = resultText;
}

createMatrix();