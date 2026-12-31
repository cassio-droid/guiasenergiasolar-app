document.addEventListener('DOMContentLoaded', () => {
  const year = new Date().getFullYear();
  const yearNode = document.getElementById('year');
  if (yearNode) yearNode.textContent = year;
  document.querySelectorAll('.year').forEach(el => el.textContent = year);

  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const nome = document.getElementById('nome').value.trim();
      const telefone = document.getElementById('telefone').value.trim();
      const email = document.getElementById('email').value.trim();
      const mensagem = document.getElementById('mensagem').value.trim();
      const subject = encodeURIComponent('Solicitação de contato pelo site - Eletec');
      const body = encodeURIComponent(`Nome: ${nome}\nTelefone: ${telefone}\nE-mail: ${email}\n\nMensagem:\n${mensagem}`);
      window.location.href = `mailto:cassio@rmfernandes.com?subject=${subject}&body=${body}`;
    });
  }
});
