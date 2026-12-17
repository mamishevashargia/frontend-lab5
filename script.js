// Завдання 1. Перевірка даних за допомогою регулярних виразів.
const form = document.getElementById('student-form');
const status = document.getElementById('status');
const rules = {
  fullname: /^[\p{L}’'ʼ-]+\s+\p{L}\.\s*\p{L}\.$/u,
  group: /^\p{L}{2}-\d{2}$/u,
  faculty: /^\p{L}{4}$/u,
  address: /^м\.\s\d{6}$/u,
  telegram: /^@[a-zA-Z]_[a-zA-Z]{5}$/
};
const titles = { fullname: 'ПІБ', group: 'Група', faculty: 'Факультет', address: 'Адреса', telegram: 'Telegram' };

form.addEventListener('submit', function (event) {
  event.preventDefault();
  let valid = true;
  const values = {};
  for (const name in rules) {
    const input = form.elements[name];
    const value = input.value.trim();
    const correct = rules[name].test(value);
    input.parentElement.classList.toggle('invalid', !correct);
    input.parentElement.classList.toggle('valid', correct);
    input.setAttribute('aria-invalid', String(!correct));
    if (!correct) valid = false;
    values[name] = value;
  }
  if (!valid) {
    status.textContent = 'Виправте поля, виділені червоним кольором.';
    return;
  }
  const result = window.open('', '_blank', 'popup,width=460,height=380');
  if (!result) {
    status.textContent = 'Дозвольте відкриття нового вікна у браузері та повторіть спробу.';
    return;
  }
  result.document.title = 'Введені дані';
  result.document.documentElement.lang = 'uk';
  result.document.body.replaceChildren();
  result.document.body.style.fontFamily = 'Arial, sans-serif';
  const heading = result.document.createElement('h2');
  heading.textContent = 'Введені дані';
  result.document.body.appendChild(heading);
  for (const name in values) {
    const p = result.document.createElement('p');
    p.textContent = `${titles[name]}: ${values[name]}`;
    result.document.body.appendChild(p);
  }
  status.textContent = 'Дані введено правильно.';
});

// Завдання 2. Варіант 5: інтерактивна клітинка №5.
const tbody = document.querySelector('#grid tbody');
const palette = document.getElementById('palette');
const cells = [];
for (let row = 0; row < 6; row++) {
  const tr = tbody.insertRow();
  for (let col = 0; col < 6; col++) {
    const td = tr.insertCell();
    td.textContent = row * 6 + col + 1;
    cells.push(td);
  }
}
const target = cells[4];
target.classList.add('target');

target.addEventListener('mouseenter', function () {
  const randomColor = '#' + Math.floor(Math.random() * 0x1000000).toString(16).padStart(6, '0');
  target.style.backgroundColor = randomColor;
});
target.addEventListener('click', function () {
  target.style.backgroundColor = palette.value;
});
target.addEventListener('dblclick', function () {
  cells.forEach(function (cell) {
    if (cell !== target) cell.style.backgroundColor = palette.value;
  });
});
