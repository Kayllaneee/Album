function abrirModal(img) {
  const modal = document.getElementById("modal");
  const modalImg = document.getElementById("imagemModal");
  const legenda = document.getElementById("legenda");
  const btnFechar = document.getElementById("btnFechar");

  modal.style.display = "flex";
  modalImg.src = img.src;
  modalImg.alt = img.alt || "";
  legenda.textContent = img.alt || "";

  document.body.style.overflow = "hidden"; // trava o scroll por trás

  // foca no botão fechar para acessibilidade/teclado
  if (btnFechar) btnFechar.focus();
}

function fecharModal() {
  const modal = document.getElementById("modal");
  modal.style.display = "none";
  document.body.style.overflow = ""; // libera scroll
}

function fecharAoClicarFora(e) {
  // só fecha se o clique foi no backdrop (div com id="modal")
  if (e.target.id === "modal") fecharModal();
}

// fechar com ESC
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") fecharModal();
});

