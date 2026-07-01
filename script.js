const form = document.getElementById("simuladorForm");
const resultado = document.getElementById("resultado");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let quantidade;
  let anos;

  // do...while para validar a quantidade inicial
  do {
    quantidade = Number(document.getElementById("quantidade").value);

    if (quantidade < 2) {
      resultado.textContent = "Informe pelo menos 2 chinchilas.";
      return;
    }
  } while (quantidade < 2);

  anos = Number(document.getElementById("anos").value);

  if (anos < 1) {
    resultado.textContent = "Informe um período de pelo menos 1 ano.";
    return;
  }

  let texto = "";
  let ano = 1;
  let total = quantidade;

  // while para calcular os anos
  while (ano <= anos) {
    texto += "Ano " + ano + ": " + total + " chinchilas\n";

    total = total * 3;

    ano++;
  }

  resultado.textContent = texto;
});
