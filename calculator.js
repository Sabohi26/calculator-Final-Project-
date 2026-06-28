const inputA = document.getElementById('valA');
const inputB = document.getElementById('valB');
const log = document.getElementById('log');
const placeholder = log.querySelector('.placeholder');

function formatResult(r){
  if (Number.isNaN(r)) return 'NaN';
  if (!Number.isFinite(r)) return r > 0 ? 'Infinity' : '-Infinity';
  if (Number.isInteger(r)) return String(r);
  return r.toFixed(4).replace(/0+$/, '').replace(/\.$/, '');
}

function addLine(expr, result, note){
  if (placeholder) placeholder.remove();
  const line = document.createElement('div');
  line.className = 'log-line';
  line.innerHTML =
    '<span class="prompt">&rsaquo;</span>' +
    '<span class="expr">' + expr + '</span>' +
    '<span class="arrow">&rarr;</span>' +
    '<span class="result">' + formatResult(result) + '</span>' +
    (note ? '<span class="note">' + note + '</span>' : '');
  log.appendChild(line);
  log.scrollTop = log.scrollHeight;
}

document.querySelectorAll('.keys button').forEach(btn => {
  btn.addEventListener('click', () => {
    const av = parseFloat(inputA.value);
    const bv = parseFloat(inputB.value);
    const op = btn.dataset.op;
    let expr, result, note = '';

    switch (op) {
      case 'add':
        result = av + bv;
        expr = `${av} + ${bv}`;
        break;
      case 'sub':
        result = av - bv;
        expr = `${av} - ${bv}`;
        break;
      case 'mul':
        result = av * bv;
        expr = `${av} * ${bv}`;
        break;
      case 'div':
        result = av / bv;
        expr = `${av} / ${bv}`;
        if (bv === 0) note = 'division by zero';
        break;
      case 'mod':
        result = av % bv;
        expr = `${av} % ${bv}`;
        if (bv === 0) note = 'division by zero';
        break;
      case 'inc': {
        let a = av;
        result = a++;       // post-increment: returns old value, then increments
        inputA.value = a;
        expr = 'a++';
        note = `a was ${av}, now ${a}`;
        break;
      }
      case 'dec': {
        let a = av;
        result = a--;       // post-decrement: returns old value, then decrements
        inputA.value = a;
        expr = 'a--';
        note = `a was ${av}, now ${a}`;
        break;
      }
    }

    addLine(expr, result, note);
  });
});
