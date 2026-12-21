// Número que recebe os agendamentos (55 + DDD + número)
const WHATSAPP = "5561998467188";
const link = texto => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;

document.querySelectorAll("[data-wa]").forEach(a => {
  const assunto = a.dataset.wa;
  a.href = link(a.dataset.com ? `Olá! Vim pelo site e quero agendar com ${a.dataset.com}.` : assunto ? `Olá! Vim pelo site e quero saber mais sobre ${assunto}.` : "Olá! Vim pelo site e quero agendar um horário.");
  a.target = "_blank";
  a.rel = "noopener";
});

// Montador de mensagem: só existe na página inicial
if (document.getElementById("form-pedido")) {
  const form = document.getElementById("form-pedido");
  const previa = document.getElementById("previa");
  const enviar = document.getElementById("enviar");

  function atualizar() {
    const dados = new FormData(form);
    const motivos = dados.getAll("motivo");
    const hora = dados.get("hora");
    let texto = "Olá! Quero agendar um horário na Recovery HS.";
    if (motivos.length) texto += ` O que me traz aí: ${motivos.join(", ")}.`;
    if (hora) texto += ` Prefiro ${hora}.`;
    previa.textContent = texto;
    enviar.href = link(texto);
  }
  enviar.target = "_blank";
  enviar.rel = "noopener";
  form.addEventListener("change", atualizar);
  form.addEventListener("submit", e => e.preventDefault());
  atualizar();
}

// No celular, esconde o botão fixo onde já existe outro botão de agendar na tela
const fixo = document.querySelector(".fixo");
const visiveis = new Set();
const observador = new IntersectionObserver(itens => {
  itens.forEach(i => i.isIntersecting ? visiveis.add(i.target) : visiveis.delete(i.target));
  fixo.classList.toggle("escondido", visiveis.size > 0);
}, { rootMargin: "0px 0px -35% 0px" });
document.querySelectorAll(".pedido, .capa, .rodape-chamada").forEach(s => observador.observe(s));

// Fecha o menu do celular depois de tocar num link
const menu = document.querySelector(".menu");
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { menu.open = false; }));
