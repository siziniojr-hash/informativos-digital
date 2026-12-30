const contactForm = document.querySelector('#contact-form');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const fields = [...new FormData(contactForm)]
    .map(([label, value]) => [label, value.trim()])
    .filter(([, value]) => value);
  const body = fields.map(([label, value]) => label + ': ' + value).join('\r\n');
  const subject = encodeURIComponent('Contato comercial | Informativos Digital');
  window.location.href = contactForm.action + '?subject=' + subject + '&body=' + encodeURIComponent(body);
});
