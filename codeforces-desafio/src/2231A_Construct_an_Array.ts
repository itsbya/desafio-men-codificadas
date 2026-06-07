import fs from 'fs';

const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
let index = 0;
const t = input[index++];
const answers: string[] = [];

for (let test = 0; test < t; test++) {
  const n = input[index++];
  const array: number[] = [];

  for (let i = 1; i <= n; i++) {
    array.push(n + i);
  }

  answers.push(array.join(' '));
}

console.log(answers.join('\n'));
