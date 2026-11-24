"use strict";

// Atualiza o ano no rodapé de todas as páginas
const ano = document.getElementById("ano");
if (ano) ano.textContent = new Date().getFullYear();

// Quiz do Alô Recife, com as perguntas do protótipo do totem
const perguntas = [
  { texto: "Que horas você quer sair?", dica: "Vamos mostrar só o que estiver aberto nesse horário.",
    opcoes: ["Agora mesmo", "Manhã · 6h às 12h", "Tarde · 12h às 18h", "Noite · a partir das 18h"] },
  { texto: "Qual região do Recife você prefere?",
    opcoes: ["Centro histórico", "Zona Norte", "Zona Oeste", "Zona Sul", "Sem preferência"] },
  { texto: "Quantas pessoas vão no passeio?",
    opcoes: ["1 pessoa · sozinho(a)", "2 pessoas · casal", "3 ou mais · família", "5 ou mais · grupos e expedições"] },
  { texto: "Prefere ambiente fechado ou aberto?",
    opcoes: ["Fechado · museus e espaços culturais", "Aberto · parques, praias e ruas", "Tanto faz"] },
  { texto: "O que você quer viver hoje?",
    opcoes: ["História e patrimônio", "Arte, música e cultura popular", "Natureza e paisagem", "Gastronomia"] },
  { texto: "Precisa de acessibilidade?", dica: "Mostramos locais adaptados para cadeirantes e outras necessidades.",
    opcoes: ["Sim, preciso", "Não é necessário"] }
];

const totem = document.getElementById("totem");
let respostas = [];

function mostrar(html) {
  totem.innerHTML = html;
  totem.querySelector("button").focus({ preventScroll: true });
}

function pergunta(i) {
  const p = perguntas[i];
  const opcoes = p.opcoes.map((o) => `<button type="button" data-op="${o}">${o}</button>`).join("");
  mostrar(
    `<progress max="${perguntas.length}" value="${i + 1}"></progress>` +
    `<p class="passo">Pergunta ${i + 1} de ${perguntas.length}</p>` +
    `<h3>${p.texto}</h3>${p.dica ? `<p>${p.dica}</p>` : ""}${opcoes}`
  );
}

// Passeio de exemplo, como no protótipo. No totem, virá da base de lugares do Recife.
function sugestao() {
  const [, , pessoas, ambiente, vivencia] = respostas;
  const maiuscula = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  const tags = [vivencia, ambiente.split(" · ")[0], pessoas.split(" · ").pop()]
    .map((t) => `<li>${maiuscula(t)}</li>`).join("");
  mostrar(
    `<p class="passo">Seu passeio ideal · dados de exemplo</p>` +
    `<h3>Paço do Frevo</h3><p>Recife Antigo · Museu do frevo</p>` +
    `<ul class="chips">${tags}</ul>` +
    `<dl class="ficha"><dt>Funcionamento</dt><dd>Terça a sexta, 10h às 17h</dd>` +
    `<dt>Acessibilidade</dt><dd>Visitas com acessibilidade</dd>` +
    `<dt>Ingresso</dt><dd>R$ 10 inteira · R$ 5 meia</dd>` +
    `<dt>No entorno</dt><dd>Marco Zero e Rua do Bom Jesus, a poucos minutos a pé</dd></dl>` +
    `<button type="button" data-acao="comecar">Refazer questionário</button>`
  );
}

if (totem) {
  totem.addEventListener("click", (evento) => {
    const botao = evento.target.closest("button");
    if (!botao) return;
    if (botao.dataset.acao === "comecar") {
      respostas = [];
      pergunta(0);
    } else if (botao.dataset.op) {
      respostas.push(botao.dataset.op);
      if (respostas.length < perguntas.length) pergunta(respostas.length);
      else sugestao();
    }
  });
}
