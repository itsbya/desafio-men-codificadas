import fs from 'fs';

const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
let index = 0;
const t = input[index++];
const answers: string[] = [];

for (let test = 0; test < t; test++) {
  const n = input[index++];
  const array = input.slice(index, index + n);
  index += n;

  let k = 1;

  for (let i = 0; i < n - 1; i++) {
    if (array[i] > array[i + 1]) {
      k = Math.max(k, array[i] - array[i + 1]);
    }
  }

  let canEndNotChanged = true;
  let canEndChanged = true;

  for (let i = 0; i < n - 1; i++) {
    const left = array[i];
    const right = array[i + 1];

    let nextNotChanged = false;
    let nextChanged = false;

    if (canEndNotChanged) {
      if (left <= right) nextNotChanged = true;
      if (left <= right + k) nextChanged = true;
    }

    if (canEndChanged) {
      if (left + k <= right) nextNotChanged = true;
      if (left <= right) nextChanged = true;
    }

    canEndNotChanged = nextNotChanged;
    canEndChanged = nextChanged;
  }

  answers.push(canEndNotChanged || canEndChanged ? 'YES' : 'NO');
}

console.log(answers.join('\n'));
