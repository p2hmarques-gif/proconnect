function scrollToForm() {
  document.getElementById("formulario").scrollIntoView({
    behavior: "smooth"
  });
}

// FORMULÁRIO
function enviarPedido() {
  let nome = document.getElementById("nome").value;
  let servico = document.getElementById("servico").value;
  let bairro = document.getElementById("bairro").value;
  let problema = document.getElementById("problema").value;

  if (!nome || !bairro || !problema) {
    alert("Preencha tudo!");
    return;
  }

  let numero = "5511999999999";

  let mensagem = `Olá! Vim pelo site ProConnect

Nome: ${nome}
Serviço: ${servico}
Bairro: ${bairro}
Problema: ${problema}`;

  window.open(`https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`);
}

// BOTÃO FLUTUANTE
function abrirWhatsApp() {
  let numero = "5511999999999";

  let mensagem = `Olá! Vim pelo site da ProConnect 👋`;

  window.open(`https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`);
}

// CHAT SIMPLES
function resposta(tipo) {
  let texto = "";

  if (tipo === "eletricista") texto = "Eletricista selecionado ⚡";
  if (tipo === "encanador") texto = "Encanador selecionado 🚿";

  document.getElementById("chatBox").innerText = texto;
}

// MENSAGENS PRONTAS
function mensagemCliente() {
  let numero = "5511999999999";

  let mensagem = `Olá! Preciso de um serviço:

📍 Bairro:
🔧 Serviço:`;

  window.open(`https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`);
}

function mensagemProfissional() {
  let numero = "5511999999999";

  let mensagem = `Quero trabalhar na ProConnect:

👷 Serviço:
📍 Cidade:`;

  window.open(`https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`);
}