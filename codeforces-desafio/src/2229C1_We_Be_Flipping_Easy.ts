import fs from 'fs';

const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
let index = 0;
const t = input[index++];
const answers: string[] = [];

for (let test = 0; test < t; test++) {
  const n = input[index++];
  const array = input.slice(index, index + n);
  index += n;

  const operations: number[] = [];
  let inverted = false;

  for (let i = n - 1; i >= 0; i--) {
    const currentValue = inverted ? -array[i] : array[i];

    if (currentValue > 0) {
      operations.push(i + 1);
      inverted = !inverted;
    }
  }

  answers.push(String(operations.length));
  if (operations.length > 0) {
    answers.push(operations.join(' '));
  }
}

console.log(answers.join('\n'));
