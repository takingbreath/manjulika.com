/* manjulika.com: the WhatsApp buttons. A person joins the queue by writing "Hey Manjulika" to her.
   On a phone, "Try Manjulika" opens WhatsApp at once. Each tap is counted by day and place, and
   nothing about the person is sent. No other scripts needed. */
(function () {
  var WA = 'https://wa.me/918825047410?text=Hey%20Manjulika';
  var local = /^(127\.0\.0\.1|localhost)$/.test(location.hostname);
  var api = local ? '' : 'https://api.manjulika.com';
  if (window.matchMedia('(pointer: coarse)').matches) {
    document.querySelectorAll('a[data-try]').forEach(function (a) {
      a.href = WA;
      a.setAttribute('data-wa', 'home');
    });
  }
  // While Manjulika takes a break the desk takes nobody new (owner, 28 Dec 2026): the join page says
  // so in place of its buttons and its form, and "Try Manjulika" leads there. The desk decides, so
  // the end of the break needs no change here. No answer: the page stays as it is.
  if (window.fetch) fetch(api + '/waitlist/state').then(function (r) { return r.json(); }).then(function (state) {
    if (!state || state.closed !== true || typeof state.message !== 'string') return;
    var join = document.querySelector('main.join');
    document.querySelectorAll('a[data-try]').forEach(function (a) {
      a.href = 'join/';
      a.removeAttribute('data-wa');
    });
    if (!join) return;
    join.querySelectorAll('.wa-start, .sms-way').forEach(function (part) { part.hidden = true; });
    var title = join.querySelector('[data-title]'), lede = join.querySelector('.join-lede');
    if (title) title.textContent = 'I am taking a break.';
    if (lede) { lede.textContent = state.message; lede.setAttribute('role', 'status'); }
  }).catch(function () {});
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[data-wa]') : null;
    if (!a || !window.fetch) return;
    try {
      fetch(api + '/waitlist/tap', {
        method: 'POST',
        keepalive: true,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ place: a.getAttribute('data-wa') })
      }).catch(function () {});
    } catch (err) { /* the count is not worth an error */ }
  });
})();
