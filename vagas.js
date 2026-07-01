(function () {
  // ===== NOVO: Preencher data atual =====
  function preencherDataAtual() {
    const agora = new Date();
    const dia = String(agora.getDate()).padStart(2, "0");
    const mes = String(agora.getMonth() + 1).padStart(2, "0");
    const ano = agora.getFullYear();
    const horas = String(agora.getHours()).padStart(2, "0");
    const minutos = String(agora.getMinutes()).padStart(2, "0");
    const segundos = String(agora.getSeconds()).padStart(2, "0");

    const dataFormatada = `${dia}/${mes}/${ano} ${horas}:${minutos}:${segundos}`;
    document.getElementById("dataEntrada").value = dataFormatada;
  }

  // Preencher imediatamente
  preencherDataAtual();

  // Opcional: atualizar a cada segundo (para relógio em tempo real)
  // setInterval(preencherDataAtual, 1000);

  // ===== Resto do código existente =====
  const vagas = document.querySelectorAll(".vaga");
  const btnProximo = document.getElementById("btnProximo");
  const statusVagaSpan = document.getElementById("statusVagaSelecionada");
  const secaoRegistro = document.getElementById("secaoRegistro");
  const secaoMapa = document.getElementById("secaoMapa");
  const vagaSelecionadaDisplay = document.getElementById(
    "vagaSelecionadaDisplay",
  );
  const btnRegistrar = document.getElementById("btnRegistrar");
  const btnVoltar = document.getElementById("btnVoltar");
  const popupOverlay = document.getElementById("popupOverlay");
  const popupOk = document.getElementById("popupOk");

  let vagaSelecionada = null;
  let nomeVagaSelecionada = null;

  function selecionarVaga(button) {
    if (button.classList.contains("selecionado")) {
      button.classList.remove("selecionado");
      button.classList.add("disponivel");
      vagaSelecionada = null;
      nomeVagaSelecionada = null;
      atualizarStatus();
      btnProximo.disabled = true;
      return;
    }

    if (button.classList.contains("indisponivel")) return;

    vagas.forEach((v) => {
      if (v.classList.contains("selecionado")) {
        v.classList.remove("selecionado");
        v.classList.add("disponivel");
      }
    });

    button.classList.remove("disponivel");
    button.classList.add("selecionado");
    vagaSelecionada = button;
    nomeVagaSelecionada =
      button.getAttribute("data-vaga") || button.textContent.trim();
    atualizarStatus();
    btnProximo.disabled = false;
  }

  function atualizarStatus() {
    if (nomeVagaSelecionada) {
      statusVagaSpan.innerHTML = `Vaga selecionada: <strong>${nomeVagaSelecionada}</strong>`;
    } else {
      statusVagaSpan.innerHTML = "Nenhuma vaga selecionada";
    }
  }

  vagas.forEach((v) => {
    v.addEventListener("click", function (e) {
      selecionarVaga(this);
    });
  });

  btnProximo.addEventListener("click", function () {
    if (!vagaSelecionada) return;
    vagaSelecionadaDisplay.textContent = nomeVagaSelecionada;
    // Atualizar a data novamente quando for para o registro
    preencherDataAtual();
    secaoMapa.style.display = "none";
    secaoRegistro.classList.add("visivel");
    secaoRegistro.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  function voltarParaMapa() {
    secaoRegistro.classList.remove("visivel");
    secaoMapa.style.display = "block";
    document.getElementById("placa").value = "";
    document.getElementById("cpf").value = "";
    if (vagaSelecionada) {
      btnProximo.disabled = false;
    }
    secaoMapa.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  btnVoltar.addEventListener("click", voltarParaMapa);

  btnRegistrar.addEventListener("click", function () {
    const placa = document.getElementById("placa").value.trim();
    const cpf = document.getElementById("cpf").value.trim();
    if (!placa || !cpf) {
      alert("Por favor, preencha a placa e o CPF.");
      return;
    }
    popupOverlay.classList.add("ativo");
  });

  function fecharPopupEVoltar() {
    popupOverlay.classList.remove("ativo");
    voltarParaMapa();
    if (vagaSelecionada) {
      vagaSelecionada.classList.remove("selecionado");
      vagaSelecionada.classList.add("disponivel");
      vagaSelecionada = null;
      nomeVagaSelecionada = null;
      atualizarStatus();
      btnProximo.disabled = true;
    }
    document.getElementById("placa").value = "";
    document.getElementById("cpf").value = "";
    vagaSelecionadaDisplay.textContent = "—";
    // Atualizar a data novamente ao voltar
    preencherDataAtual();
  }

  popupOk.addEventListener("click", fecharPopupEVoltar);
  popupOverlay.addEventListener("click", function (e) {
    if (e.target === popupOverlay) {
      fecharPopupEVoltar();
    }
  });

  atualizarStatus();
  btnProximo.disabled = true;
  secaoRegistro.classList.remove("visivel");
  secaoMapa.style.display = "block";
})();
