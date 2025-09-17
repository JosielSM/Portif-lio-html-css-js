// Rolagem suave para o topo
document.getElementById('back-to-top').addEventListener('click', () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
});

// Newsletter form submit
document.getElementById('newsletter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Obrigado pela sua inscrição!');
    e.target.reset();
});

// Pegar os botões
const btnSaibaMais = document.getElementById("btnSaibaMais");
const btnPortifolio = document.getElementById("btnPortifolio");

// Pegar os modais
const modalSaibaMais = document.getElementById("modalSaibaMais");
const modalPortifolio = document.getElementById("modalPortifolio");

// Abrir os modais
btnSaibaMais.onclick = () => modalSaibaMais.style.display = "block";
btnPortifolio.onclick = () => modalPortifolio.style.display = "block";

// Fechar clicando no X
document.querySelectorAll(".close").forEach(btn => {
  btn.addEventListener("click", (e) => {
    const modalId = e.target.getAttribute("data-modal");
    document.getElementById(modalId).style.display = "none";
  });
});

// Fechar clicando fora
window.onclick = (event) => {
  if (event.target.classList.contains("modal")) {
    event.target.style.display = "none";
  }
}
