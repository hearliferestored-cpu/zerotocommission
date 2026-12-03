/* Zero to Commission: "Email me my results" box for the free tools.
   The page defines window.ztcResults = { link: function () { return url; }, noun: 'plan' }
   and has <div id="emailbox"></div>. Nothing is sent unless the visitor submits this form.
   It posts the email address and the results link to a Brevo double opt-in form. */
(function () {
  var ACTION = 'https://83b03bdb.sibforms.com/v2/serve/MUIFAK3pVTVDf2ypux4wFoWRBHriXH7sGRgJad_qkbUwP2z3tiryrqDO1r4fHko5JDoEADdV7IG6ACtW4007bKDtDyFkm8H63HbWOz6rJ6W0fSMmhs-mN0XebMGJE5_23FF6U2JKgSrDFxU07pUJUdHJCg2Jd7T0ht-UbM90YaiXjEWle2tfMl-LU5nqHltZAKGqrnN8DgbXiDX2Gg==';
  var box = document.getElementById('emailbox');
  if (!box || !window.ztcResults) return;
  var noun = window.ztcResults.noun || 'results';

  box.innerHTML =
    '<h3>Email me my ' + noun + '</h3>' +
    '<p>Get a link that reopens this ' + noun + ', plus the free First Offer Checklist. Optional: the tool works the same without it.</p>' +
    '<form id="emf" novalidate>' +
    '<label for="emf-email" class="sr">Your email</label>' +
    '<input type="email" id="emf-email" name="EMAIL" placeholder="you@example.com" autocomplete="email" required>' +
    '<input type="text" name="email_address_check" value="" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true">' +
    '<button type="submit" class="btn">Email it to me</button>' +
    '</form>' +
    '<p class="emf-msg" id="emf-msg" role="status" aria-live="polite"></p>' +
    '<p class="emf-note">Double opt-in: confirm by email first. You\'ll also get a few short emails about getting started (unsubscribe any time). ' +
    'This sends your email address and the ' + noun + ' link, which includes what you typed above, to Brevo, our email provider. See our <a href="/legal.html#privacy">Privacy Policy</a>.</p>';

  var form = document.getElementById('emf'), msg = document.getElementById('emf-msg');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var email = document.getElementById('emf-email').value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.textContent = 'Please enter a valid email address.'; return; }
    var fd = new FormData(form);
    fd.append('TOOL_LINK', window.ztcResults.link());
    fd.append('locale', 'en');
    var btn = form.querySelector('button'); btn.disabled = true; msg.textContent = 'Sending...';
    fetch(ACTION, { method: 'POST', body: fd, mode: 'no-cors' }).then(function () {
      msg.textContent = 'Almost done: check your inbox and click the confirmation link. Your ' + noun + ' link arrives right after.';
      form.reset();
    }, function () {
      msg.textContent = 'That didn\'t go through. Use "Copy link" above to keep your ' + noun + ', or try again later.';
      btn.disabled = false;
    });
  });
})();
