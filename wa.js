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
