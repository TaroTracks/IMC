//calcular el IMC
function calcularIMC(peso, altura) {
  return peso / (altura * altura);
}

//categoría
function obtenerCategoria(imc) {
  if (imc < 18.5) return "Bajo peso";
  if (imc < 24.9) return "Normal";
  if (imc < 29.9) return "Sobrepeso";
  return "Obesidad";
}

//resultado
function mostrarIMC(imc, categoria) {
  let imagen = "";

  switch (categoria) {
    case "Bajo peso": imagen = "delgado.png"; break;
    case "Normal": imagen = "normal.png"; break;
    case "Sobrepeso": imagen = "sobrepeso.png"; break;
    case "Obesidad": imagen = "obesidad.png"; break;
  }

  document.getElementById("resultadoIMC").innerHTML = `
    <p>Tu IMC es ${imc.toFixed(2)}</p>
    <p>Clasificación: ${categoria}</p>
    <img src="${imagen}" alt="${categoria}" width="150">
  `;
}

//escuchador
document.getElementById("formIMC").addEventListener("submit", function(e) {
  e.preventDefault();

  let peso = parseFloat(document.getElementById("peso").value);
  let altura = parseFloat(document.getElementById("altura").value);

  let imc = calcularIMC(peso, altura);
  let categoria = obtenerCategoria(imc);
  mostrarIMC(imc, categoria);
});