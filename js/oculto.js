const texto = [
  "Iniciando o Depósito Secreto...",
  "Carregando 8 produtos 'originais'...",
  "Ponte da Amizade: liberada (por enquanto)",
  "Fiscal: distraído com um pastel e caldo de cana",
  "Cofre: R$ 12,40 em moedas de 1 real",
  "",
  "Bem-vindo, sacoleiro. Você não deveria estar aqui.",
  "",
  "🎁 Cupom secreto: PONTE10"
].join("\n");

const alvo = document.getElementById("texto");
let i = 0;

const timer = setInterval(() => {
  alvo.textContent = texto.slice(0, ++i);
  if (i >= texto.length) clearInterval(timer);
}, 22);
