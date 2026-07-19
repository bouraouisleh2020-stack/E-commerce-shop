document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const message = document.getElementById('formMessage');

  form?.addEventListener('submit', (event) => {
    event.preventDefault();

    const fields = ['firstName', 'lastName', 'email', 'phone', 'subject', 'message'];
    let isValid = true;

    fields.forEach((field) => {
      const input = document.getElementById(field);
      if (!input?.value.trim()) {
        isValid = false;
        input?.classList.add('error');
      } else {
        input?.classList.remove('error');
      }
    });

    if (!isValid) {
      message.textContent = 'Veuillez remplir tous les champs correctement.';
      return;
    }

    message.textContent = 'Merci pour votre message. Nous vous répondrons bientôt.';
    form.reset();
  });
});
