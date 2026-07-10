const menuToggle = document.querySelector('.menu-toggle');
const mainMenu = document.querySelector('.main-menu');

if (menuToggle && mainMenu) {
  menuToggle.addEventListener('click', () => {
    mainMenu.classList.toggle('open');
  });

  mainMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => mainMenu.classList.remove('open'));
  });
}

const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealElements.forEach((element) => revealObserver.observe(element));

document.querySelectorAll('form[data-contact-form]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const name = data.get('Nome') || data.get('Name') || '';
    const email = data.get('Email') || '';
    const phone = data.get('Telefono') || data.get('Phone') || '';
    const subjectField = data.get('Oggetto') || '';
    const message = data.get('Messaggio') || data.get('Message') || '';

    const subject = subjectField
      ? `Richiesta consulenza - ${subjectField}`
      : 'Richiesta consulenza dal sito';

    const body = [
      `Nome: ${name}`,
      `Email: ${email}`,
      `Telefono: ${phone}`,
      '',
      'Messaggio:',
      `${message}`,
      '',
      '---',
      'Messaggio generato dal modulo contatti del sito.'
    ].join('\n');

    const mailto = `mailto:gabrieleconsiglio93@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  });
});
