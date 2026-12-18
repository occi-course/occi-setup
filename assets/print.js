(function () {
  var s = document.currentScript;
  var base = s.src.replace(/print\.js.*$/, '');
  var l = document.createElement('link');
  l.rel = 'stylesheet';
  l.href = base + 'print.css';
  document.head.appendChild(l);
  function add() {
    if (document.getElementById('occi-print-btn')) return;
    var b = document.createElement('button');
    b.id = 'occi-print-btn';
    b.type = 'button';
    b.textContent = '\uD83D\uDDA8 Print';
    b.title = 'Print this page (printer-friendly)';
    b.onclick = function () { window.print(); };
    document.body.appendChild(b);
  }
  if (document.body) add(); else document.addEventListener('DOMContentLoaded', add);
})();
