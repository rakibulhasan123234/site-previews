(function () {
  // Reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Demo estimate form: validates, never sends anything anywhere
  var form = document.getElementById('estimate-form');
  var note = document.getElementById('form-note');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      ['name', 'phone'].forEach(function (n) {
        var f = form.elements[n];
        var bad = !f.value.trim();
        f.classList.toggle('invalid', bad);
        if (bad) ok = false;
      });
      if (!ok) {
        note.className = 'form-note err';
        note.textContent = 'Please add your name and phone number.';
        return;
      }
      note.className = 'form-note';
      note.textContent = 'Thanks! On the live site this request would go straight to the office. (Demo — nothing was sent.)';
      form.reset();
    });
  }
})();
