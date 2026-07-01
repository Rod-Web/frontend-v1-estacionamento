(function () {
  const btnCadastrar = document.getElementById("btnCadastrar");
  const popupOverlay = document.getElementById("popupOverlay");
  const popupOk = document.getElementById("popupOk");

  // Validação simples
  function validarCampos() {
    const campos = document.querySelectorAll(".campo input, .campo select");
    let todosPreenchidos = true;

    campos.forEach((campo) => {
      if (campo.tagName === "SELECT") {
        if (campo.value === "") {
          todosPreenchidos = false;
          campo.style.borderColor = "#c94a4a";
        } else {
          campo.style.borderColor = "#d8e2ee";
        }
      } else {
        if (campo.value.trim() === "") {
          todosPreenchidos = false;
          campo.style.borderColor = "#c94a4a";
        } else {
          campo.style.borderColor = "#d8e2ee";
        }
      }
    });

    return todosPreenchidos;
  }

  // Evento de cadastrar
  btnCadastrar.addEventListener("click", function () {
    if (!validarCampos()) {
      alert("Por favor, preencha todos os campos.");
      return;
    }

    // Mostrar popup de sucesso
    popupOverlay.classList.add("ativo");
  });

  // Fechar popup
  function fecharPopup() {
    popupOverlay.classList.remove("ativo");
    // Limpar todos os campos (opcional)
    // document.querySelectorAll('.campo input, .campo select').forEach(campo => {
    //     if (campo.tagName === 'SELECT') {
    //         campo.value = '';
    //     } else {
    //         campo.value = '';
    //     }
    //     campo.style.borderColor = '#d8e2ee';
    // });
  }

  popupOk.addEventListener("click", fecharPopup);

  // Clicar fora do popup também fecha
  popupOverlay.addEventListener("click", function (e) {
    if (e.target === popupOverlay) {
      fecharPopup();
    }
  });

  // Remover borda vermelha ao digitar
  document.querySelectorAll(".campo input, .campo select").forEach((campo) => {
    campo.addEventListener("input", function () {
      if (this.value.trim() !== "") {
        this.style.borderColor = "#d8e2ee";
      }
    });
    campo.addEventListener("change", function () {
      if (this.value !== "") {
        this.style.borderColor = "#d8e2ee";
      }
    });
  });
})();
