// Exibe mensagem ao clicar no botão
document.getElementById("btnMensagem").addEventListener("click", function() {
  document.getElementById("mensagem").textContent = "Você clicou no botão! 🚀";
});

// Captura envio do formulário
document.getElementById("formContato").addEventListener("submit", function(event) {
  event.preventDefault();
  
  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  
  document.getElementById("respostaForm").textContent = 
    `Obrigado, ${nome}! Entraremos em contato pelo e-mail: ${email}`;
  
  this.reset();
});
