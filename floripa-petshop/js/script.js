/* =========================================================
   FLORIPA PETSHOP — SCRIPT PRINCIPAL
   ========================================================= */

// Espera o HTML carregar completamente antes de rodar o código
document.addEventListener("DOMContentLoaded", function () {

  /* ---------------------------------------------------------
     1) MENU MOBILE (abrir/fechar)
  --------------------------------------------------------- */
  const navToggle = document.getElementById("navToggle");
  const nav = document.getElementById("nav");

  navToggle.addEventListener("click", function () {
    nav.classList.toggle("aberto");

    // atualiza o atributo de acessibilidade
    const aberto = nav.classList.contains("aberto");
    navToggle.setAttribute("aria-expanded", aberto);
  });

  // fecha o menu automaticamente ao clicar em um link (no celular)
  const linksDoMenu = nav.querySelectorAll(".nav__link, .nav__cta");
  linksDoMenu.forEach(function (link) {
    link.addEventListener("click", function () {
      nav.classList.remove("aberto");
    });
  });

  /* ---------------------------------------------------------
     2) BOTÃO "VOLTAR AO TOPO"
  --------------------------------------------------------- */
  const botaoTopo = document.getElementById("voltarTopo");

  window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
      botaoTopo.classList.add("visivel");
    } else {
      botaoTopo.classList.remove("visivel");
    }
  });

  botaoTopo.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------------------------------------------------------
     3) ANO ATUAL NO RODAPÉ
  --------------------------------------------------------- */
  document.getElementById("anoAtual").textContent = new Date().getFullYear();

  /* ---------------------------------------------------------
     4) VALIDAÇÃO DO FORMULÁRIO DE CONTATO
  --------------------------------------------------------- */
  const form = document.getElementById("contatoForm");

  const campoNome = document.getElementById("nome");
  const campoEmail = document.getElementById("email");
  const campoMensagem = document.getElementById("mensagem");

  const erroNome = document.getElementById("erroNome");
  const erroEmail = document.getElementById("erroEmail");
  const erroMensagem = document.getElementById("erroMensagem");

  const mensagemSucesso = document.getElementById("formSucesso");

  // expressão regular simples para validar o formato do e-mail
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.addEventListener("submit", function (evento) {
    evento.preventDefault(); // impede o envio real, já que é só front-end

    let formularioValido = true;

    // limpa mensagens de erro antigas
    limparErro(campoNome, erroNome);
    limparErro(campoEmail, erroEmail);
    limparErro(campoMensagem, erroMensagem);
    mensagemSucesso.textContent = "";

    // validação: nome obrigatório
    if (campoNome.value.trim() === "") {
      mostrarErro(campoNome, erroNome, "Por favor, preencha o seu nome.");
      formularioValido = false;
    }

    // validação: e-mail obrigatório e com formato válido
    if (campoEmail.value.trim() === "") {
      mostrarErro(campoEmail, erroEmail, "Por favor, preencha o seu e-mail.");
      formularioValido = false;
    } else if (!regexEmail.test(campoEmail.value.trim())) {
      mostrarErro(campoEmail, erroEmail, "Digite um e-mail válido (ex: nome@email.com).");
      formularioValido = false;
    }

    // validação: mensagem obrigatória
    if (campoMensagem.value.trim() === "") {
      mostrarErro(campoMensagem, erroMensagem, "Escreva uma mensagem para a gente.");
      formularioValido = false;
    }

    // se tudo estiver certo, mostra a mensagem de sucesso e limpa o formulário
    if (formularioValido) {
      mensagemSucesso.textContent = "Mensagem enviada com sucesso! Em breve entraremos em contato. 🐾";
      form.reset();
    }
  });

  // função auxiliar: exibe erro em um campo
  function mostrarErro(campo, elementoErro, texto) {
    campo.classList.add("invalido");
    elementoErro.textContent = texto;
  }

  // função auxiliar: remove erro de um campo
  function limparErro(campo, elementoErro) {
    campo.classList.remove("invalido");
    elementoErro.textContent = "";
  }

});
