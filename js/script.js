/* One Call Solutions — PRECISION theme scripts */
(function () {
  var burger = document.querySelector('.burger');
  var nav = document.querySelector('.nav');
  if (burger && nav) burger.addEventListener('click', function () { nav.classList.toggle('open'); });

  var head = document.querySelector('.head');
  if (head) {
    var onScroll = function () { head.classList.toggle('scrolled', window.scrollY > 20); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  var els = document.querySelectorAll('[data-rise]');
  if ('IntersectionObserver' in window && els.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          var d = e.target.getAttribute('data-delay') || 0;
          e.target.style.transitionDelay = d + 'ms';
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  }

  var form = document.getElementById('quoteForm');
  if (form) {
    try {
      var sParam = new URLSearchParams(location.search).get('service');
      if (sParam && form.service) {
        for (var i = 0; i < form.service.options.length; i++) {
          if (form.service.options[i].value === sParam) { form.service.value = sParam; break; }
        }
      }
    } catch (e) {}
    var msg = document.getElementById('formMsg');
    var btn = form.querySelector('button[type="submit"]');
    var label = btn ? btn.textContent : 'Submit';
    function showMsg(t, text) { msg.className = 'form-msg ' + t; msg.textContent = text; msg.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var name = form.name.value.trim(), phone = form.phone.value.trim();
      if (!name || !phone) { showMsg('err', 'Please add your name and phone number so we can reach you.'); return; }
      var action = form.getAttribute('action') || '';
      var usingFormspree = action.indexOf('YOUR_FORM_ID') === -1 && action.indexOf('formspree.io') !== -1;
      if (usingFormspree) {
        btn.disabled = true; btn.textContent = 'Sending…';
        fetch(action, { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } })
          .then(function (r) { if (r.ok) { form.reset(); showMsg('ok', "Thanks — your request is in. We'll call you back shortly to schedule your free estimate."); } else showMsg('err', 'Something went wrong. Please call us directly and we\'ll take care of it.'); })
          .catch(function () { showMsg('err', 'Network issue. Please call us directly and we\'ll take care of it.'); })
          .finally(function () { btn.disabled = false; btn.textContent = label; });
      } else {
        var body = encodeURIComponent('Name: ' + name + '\nPhone: ' + phone + '\nEmail: ' + form.email.value + '\nAddress: ' + form.address.value + '\nService: ' + form.service.value + '\n\nDetails:\n' + form.message.value);
        window.location.href = 'mailto:eric@onecallsolutionspa.com?subject=' + encodeURIComponent('Website Quote Request — ' + name) + '&body=' + body;
        showMsg('ok', 'Opening your email app with the request. (Connect a form service to receive these automatically — see the setup note.)');
      }
    });
  }
  var y = document.getElementById('yr'); if (y) y.textContent = new Date().getFullYear();
})();
