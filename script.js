// Newsletter form handler
document.getElementById('newsletter-form').addEventListener('submit', function (e) {
  e.preventDefault();
  alert('Obrigado por se inscrever na nossa newsletter!');
  this.reset();
});

// Contact form handler
document.getElementById('contact-form').addEventListener('submit', function (e) {
  e.preventDefault();
  alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
  this.reset();
});
