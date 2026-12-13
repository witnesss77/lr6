function pow(x, n) {
  if (!Number.isInteger(n) || n <= 0) {
    throw new Error('n должно быть натуральным числом (1, 2, 3...)');
  }

  let answer = 1;
  let count = 0;
  while (count < n) {
    answer = answer * x;
    count++;
  }
  return answer;
}

function gcd(a, b) {
  if (![a, b].every(value => Number.isInteger(value) && value >= 0)) {
    throw new Error('a и b должны быть целыми неотрицательными числами');
  }

  while (b > 0) {
    [a, b] = [b, a % b];
  }
  return a;
}

function minDigit(x) {
  if (!Number.isInteger(x) || x < 0) {
    throw new Error('x должно быть целым неотрицательным числом');
  }

  let smallest = 9;
  do {
    smallest = Math.min(smallest, x % 10);
    x = Math.floor(x / 10);
  } while (x > 0);

  return smallest;
}

function pluralizeRecords(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error('n должно быть целым неотрицательным числом');
  }

  const lastTwo = n % 100;
  const lastOne = n % 10;
  let words = ['было найдено', 'записей'];

  if (lastTwo < 11 || lastTwo > 14) {
    if (lastOne === 1) {
      words = ['была найдена', 'запись'];
    } else if (lastOne >= 2 && lastOne <= 4) {
      words = ['были найдены', 'записи'];
    }
  }

  return `В результате выполнения запроса ${words[0]} ${n} ${words[1]}`;
}

function fibb(n) {
  if (!Number.isInteger(n) || n < 0 || n > 1000) {
    throw new Error('n должно быть целым числом от 0 до 1000');
  }

  let previous = 0n;
  let current = 1n;
  for (let index = 0; index < n; index++) {
    [previous, current] = [current, previous + current];
  }
  return previous;
}

const exercises = [
  {
    button: 'btn-pow',
    result: 'res-pow',
    inputs: ['pow-x', 'pow-n'],
    calculate: (x, n) => `Результат: ${pow(x, n)}`
  },
  {
    button: 'btn-gcd',
    result: 'res-gcd',
    inputs: ['gcd-a', 'gcd-b'],
    calculate: (a, b) => `НОД(${a}, ${b}) = ${gcd(a, b)}`
  },
  {
    button: 'btn-min',
    result: 'res-min',
    inputs: ['min-x'],
    calculate: x => `Наименьшая цифра в ${x}: ${minDigit(x)}`
  },
  {
    button: 'btn-plur',
    result: 'res-plur',
    inputs: ['plur-n'],
    calculate: n => pluralizeRecords(n)
  },
  {
    button: 'btn-fib',
    result: 'res-fib',
    inputs: ['fib-n'],
    calculate: n => `fibb(${n}) = ${fibb(n)}`
  }
];

function runExercise(exercise) {
  const output = document.getElementById(exercise.result);
  const values = exercise.inputs.map(id => Number(document.getElementById(id).value));

  try {
    output.textContent = exercise.calculate(...values);
    output.classList.remove('error');
  } catch (error) {
    output.textContent = error.message;
    output.classList.add('error');
  }
}

document.querySelector('main').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;

  const exercise = exercises.find(item => item.button === button.id);
  if (exercise) runExercise(exercise);
});

exercises.forEach(runExercise);
