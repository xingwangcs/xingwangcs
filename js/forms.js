// forms.js — contact form client-side validation + fake submit (Pages is static)

(function () {
  'use strict';

  function init() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', e => {
      e.preventDefault();
      const data = new FormData(form);
      const fields = {
        name: (data.get('name') || '').toString().trim(),
        email: (data.get('email') || '').toString().trim(),
        company: (data.get('company') || '').toString().trim(),
        country: (data.get('country') || '').toString().trim(),
        message: (data.get('message') || '').toString().trim(),
      };
      const errors = [];
      if (fields.name.length < 2) errors.push('Please enter your name.');
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(fields.email)) errors.push('Please enter a valid email address.');
      if (fields.message.length < 10) errors.push('Please share a few sentences about your inquiry.');
      if (errors.length) {
        alert(errors.join('\n'));
        return;
      }
      // Static Pages has no backend. Open a mailto to the support inbox.
      const subject = encodeURIComponent('Xingwang inquiry from ' + fields.name + (fields.company ? ' (' + fields.company + ')' : ''));
      const body = encodeURIComponent(
        'Name: ' + fields.name + '\n' +
        'Company: ' + (fields.company || '—') + '\n' +
        'Email: ' + fields.email + '\n' +
        'Country: ' + (fields.country || '—') + '\n\n' +
        'Message:\n' + fields.message + '\n'
      );
      window.location.href = `mailto:support@xingwangcs.com?subject=${subject}&body=${body}`;

      const ok = document.createElement('div');
      ok.className = 'form__success';
      ok.textContent = 'Opening your email client to send the message to support@xingwangcs.com…';
      form.replaceWith(ok);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    requestAnimationFrame(init);
  }
})();
