const produtos = [
  { id: 1, nome: "iPhone 15 Pro Max Ultra (Aple)", foto: "img/iphone.webp", de: 9999.99, por: 299.9, selo: "Quase novo", frase: "Vem com 12 câmeras. Nenhuma funciona, mas são 12." },
  { id: 2, nome: "Relógio Rolix Submariner", foto: "img/rolex.webp", de: 80000, por: 49.9, selo: "Resiste à água*", frase: "*Resiste até a primeira lavada de mão." },
  { id: 3, nome: "Perfume Shanel Nº 5", foto: "img/chanel.webp", de: 800, por: 19.9, selo: "Cheiro de rico", frase: "Cheira a Chanel por uns 7 minutos. Depois cheira a álcool." },
  { id: 4, nome: "Tênis Nikie Air Max", foto: "img/nike-airmax.webp", de: 1200, por: 89.9, selo: "Original*", frase: "O 'swoosh' está só levemente torto. Ninguém percebe." },
  { id: 5, nome: "Fone AirPods Pró Max Plus", foto: "img/airpods.webp", de: 2500, por: 39.9, selo: "Bluetooth", frase: "Conecta no celular de qualquer pessoa num raio de 50 metros." },
  { id: 6, nome: "Drone com Câmera 8K", foto: "img/drone.webp", de: 5000, por: 149.9, selo: "Voa (às vezes)", frase: "A câmera 8K é um adesivo. O drone sobe 2 metros e pede ajuda." },
  { id: 7, nome: "Caixa de Som JBLL Boombastic", foto: "img/jbl.webp", de: 1500, por: 59.9, selo: "Grave potente", frase: "Faz tanto barulho que o vizinho já te adicionou no Zap." },
  { id: 8, nome: "Powerbank 99999mAh", foto: "img/powerbank.webp", de: 400, por: 29.9, selo: "Energia infinita", frase: "Na verdade tem 300mAh. O resto é peso de chumbo, para dar confiança." }
];

const frasesFinal = [
  "Sua mercadoria está na Ponte da Amizade. Reze para o fiscal estar de bom humor. 🙏",
  "Compra finalizada! O sacoleiro já partiu de chinelo rumo à sua casa. 🩴",
  "Pedido confirmado! A Receita Federal te deseja uma boa tarde. 🕵️",
  "Parabéns! Você acaba de economizar R$ 9.000 e perder R$ 300 de paz de espírito. 😎",
  "Pedido feito! Entrega em 3 a 90 dias úteis (ou quando o ônibus passar). 🚌"
];

const frasesToast = [
  "Adicionado! O sacoleiro agradece. ",
  "Boa escolha! (talvez) ",
  "Mais um para a sacola! A fiscalização já está sabendo. ",
  "Adicionado! Original* (*quase). "
];

let carrinho = {};
const porId = Object.fromEntries(produtos.map((p) => [p.id, p]));

const $ = (id) => document.getElementById(id);
const reais = (valor) => valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const sortear = (lista) => lista[Math.floor(Math.random() * lista.length)];

// Monta os cards uma única vez
$("produtos").innerHTML = produtos.map((p) => `
  <div class="card">
    <span class="selo">${p.selo}</span>
    <img src="${p.foto}" alt="${p.nome}" loading="lazy">
    <h3>${p.nome}</h3>
    <p class="frase">${p.frase}</p>
    <div class="de">De ${reais(p.de)}</div>
    <div class="por">Por ${reais(p.por)}</div>
    <button class="btn" onclick="adicionar(${p.id})">Quero! 🛒</button>
  </div>`).join("");

function adicionar(id) {
  carrinho[id] = (carrinho[id] || 0) + 1;
  atualizarCarrinho();
  toast(sortear(frasesToast));
}

function remover(id) {
  if (!carrinho[id]) return;
  if (--carrinho[id] < 1) delete carrinho[id];
  atualizarCarrinho();
}

function atualizarCarrinho() {
  let total = 0;
  let qtd = 0;

  const itens = Object.entries(carrinho).map(([id, n]) => {
    const p = porId[id];
    total += p.por * n;
    qtd += n;
    return `
      <div class="item">
        <span><img class="mini" src="${p.foto}" alt="${p.nome}"> ${p.nome} x${n}</span>
        <span>${reais(p.por * n)}</span>
        <button onclick="remover(${p.id})">−</button>
      </div>`;
  });

  $("itens").innerHTML = itens.join("") ||
    '<p class="vazio">Sua sacola está vazia, igual a carteira do sacoleiro no domingo. 🦗</p>';
  $("total").textContent = reais(total);
  $("contador").textContent = qtd;
}

function abrirCarrinho() { document.body.classList.add("carrinho-aberto"); }
function fecharCarrinho() { document.body.classList.remove("carrinho-aberto"); }

function finalizar() {
  if (!Object.keys(carrinho).length) {
    return toast("Sacola vazia! Nem o sacoleiro atravessa a ponte por nada. 🦗");
  }
  alert(sortear(frasesFinal));
  carrinho = {};
  atualizarCarrinho();
  fecharCarrinho();
}

let timerToast;
function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("mostrar");
  clearTimeout(timerToast);
  timerToast = setTimeout(() => t.classList.remove("mostrar"), 2200);
}

atualizarCarrinho();
