# Desafio Codeforces — Mentoria Codificadas | Além do Código

## Sobre este repositório

Este repositório contém minha resolução para o desafio de programação proposto na mentoria **Codificadas | Além do Código**, utilizando problemas da plataforma [Codeforces](https://codeforces.com/) com auxílio de Inteligência Artificial.

Escolhi resolver três problemas com dificuldade entre **800 e 1100**, usando **TypeScript**, porque é uma linguagem que eu já venho estudando e que me ajuda a praticar lógica com uma sintaxe parecida com JavaScript, mas com mais organização e segurança.

---

## Problemas escolhidos

| # | Nome do problema | Link | Dificuldade |
| :-- | :-- | :-- | :-- |
| 1 | 2231A - Construct an Array | [Ver no Codeforces](https://codeforces.com/problemset/problem/2231/A) | 800 |
| 2 | 2229C1 - We Be Flipping (Easy Version) | [Ver no Codeforces](https://codeforces.com/problemset/problem/2229/C1) | 900 |
| 3 | 2231B - Another Sorting Problem | [Ver no Codeforces](https://codeforces.com/problemset/problem/2231/B) | 1100 |

---

## Problema 1 — 2231A - Construct an Array

### O que o problema pede?

O problema pede para construir um array com `n` números inteiros. Cada número precisa estar entre `1` e `2 * n`.

Além disso, todos os números do array e todas as somas de elementos vizinhos precisam ser diferentes entre si.

Ou seja, não pode existir nenhum valor repetido entre:

- os próprios elementos do array;
- as somas `a1 + a2`, `a2 + a3`, `a3 + a4` e assim por diante.

### Como eu resolvi?

A ideia foi escolher números grandes, começando de `n + 1` até `2n`.

Exemplo: se `n = 5`, o array fica:

```txt
6 7 8 9 10
```

Esses números estão dentro do limite permitido, porque o maior valor é `2n`.

As somas dos vizinhos sempre serão maiores que `2n`, então elas nunca vão repetir um número do próprio array.

Além disso, como o array está em ordem crescente, as somas dos vizinhos também ficam diferentes.

### Explicando como para uma criança de 10 anos

Imagine que eu preciso escolher figurinhas de um álbum sem repetir nenhuma. Para facilitar, eu escolho só as figurinhas da parte final do álbum.

Depois, quando eu somo duas figurinhas vizinhas, o resultado fica tão grande que não tem como ser igual a nenhuma figurinha escolhida antes.

Então eu evito repetição de um jeito simples.

### Código

```ts
import * as fs from 'fs';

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
```

---

## Problema 2 — 2229C1 - We Be Flipping (Easy Version)

### O que o problema pede?

O problema dá um array com números positivos e negativos. A operação permitida é escolher uma posição `i`, desde que o número atual naquela posição seja positivo, e inverter o sinal de todos os números do começo do array até essa posição.

O objetivo é fazer algumas operações para deixar a soma final do array o menor possível.

Como a menor soma acontece quando todos os números ficam negativos, a ideia é tentar transformar todos os elementos em negativos.

### Como eu resolvi?

Eu percorri o array de trás para frente.

Por que de trás para frente?

Porque quando eu faço uma operação na posição `i`, ela só mexe nos elementos antes dela ou nela mesma. Então os elementos que já ficaram certos depois da posição `i` não são alterados.

Durante a leitura de trás para frente, eu acompanho se os sinais estão invertidos ou não. Se o valor atual estiver positivo, faço a operação nessa posição e marco que os próximos elementos analisados foram invertidos.

### Explicando como para uma criança de 10 anos

Pensa em uma fila de lâmpadas, onde cada lâmpada pode estar com sinal positivo ou negativo.

Eu começo olhando da última lâmpada para a primeira. Se a lâmpada que estou olhando está positiva, eu aperto um botão que troca o sinal dela e de todas as lâmpadas antes dela.

Como eu estou andando de trás para frente, as lâmpadas que já arrumei lá no final não são bagunçadas de novo.

### Código

```ts
import * as fs from 'fs';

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
```

---

## Problema 3 — 2231B - Another Sorting Problem

### O que o problema pede?

O problema dá um array e permite escolher um número positivo `k`. Depois disso, podemos escolher alguns elementos do array e somar `k` a eles.

A pergunta é: existe alguma forma de fazer isso para deixar o array em ordem não decrescente?

Ordem não decrescente significa que cada elemento precisa ser menor ou igual ao próximo.

Exemplo:

```txt
1 2 2 5
```

está em ordem não decrescente.

Mas:

```txt
3 1 4
```

não está, porque `3` vem antes de `1`.

### Como eu resolvi?

Primeiro, percebi que o valor de `k` precisa ser grande o suficiente para corrigir as quedas do array.

Uma queda acontece quando um número é maior que o próximo.

Exemplo:

```txt
10 5
```

Aqui existe uma queda de `5`, porque `10 - 5 = 5`.

Então eu escolho `k` como a maior queda encontrada no array. Se não houver queda, uso `k = 1`.

Depois disso, uso uma ideia parecida com programação dinâmica. Para cada posição, eu guardo duas possibilidades:

- é possível chegar nessa posição sem somar `k` nela?
- é possível chegar nessa posição somando `k` nela?

Se pelo menos uma possibilidade funcionar até o final, a resposta é `YES`. Caso contrário, é `NO`.

### Explicando como para uma criança de 10 anos

Imagine que alguns números estão fora da escadinha. Eu posso colocar um bloquinho do mesmo tamanho embaixo de alguns números para eles ficarem mais altos.

Esse bloquinho tem tamanho `k`.

Eu escolho um tamanho de bloquinho que consiga consertar a maior descida da escada. Depois vou olhando número por número e pergunto:

- funciona se eu não colocar bloquinho aqui?
- funciona se eu colocar bloquinho aqui?

Se eu conseguir chegar até o final da escada sem ela descer, então dá certo.

### Código

```ts
import * as fs from 'fs';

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
```

---

## IA utilizada

**Qual IA você usou?**

Usei o **ChatGPT** como ferramenta de apoio para estudar a lógica dos problemas, revisar minhas ideias e transformar as soluções em explicações mais fáceis de entender.

**Como a IA me ajudou?**

A IA me ajudou principalmente a interpretar os enunciados, pensar em estratégias mais simples e entender o motivo de cada solução funcionar.

Eu não usei a IA apenas para copiar e colar código. Usei como uma forma de estudo, perguntando o raciocínio por trás das respostas e tentando entender o passo a passo antes de montar a solução final.

---

## Reflexão

### Dificuldades encontradas

A maior dificuldade foi interpretar os enunciados do Codeforces, porque eles são em inglês e costumam ter uma linguagem bem direta e matemática.

Também achei desafiador entender o terceiro problema, porque ele exige pensar em possibilidades diferentes para cada posição do array. Foi o problema que mais me fez raciocinar sobre estados e decisões.

### O que aprendi

Aprendi que muitos problemas de lógica ficam mais simples quando eu procuro um padrão.

No primeiro problema, o padrão foi escolher números maiores para evitar repetição com as somas.

No segundo, aprendi a importância de percorrer o array na direção certa. Indo de trás para frente, eu consigo arrumar uma parte sem estragar o que já foi resolvido.

No terceiro, aprendi uma introdução prática à ideia de programação dinâmica, guardando possibilidades em vez de tentar testar todas as combinações manualmente.

### Como foi a experiência?

Foi uma experiência desafiadora, mas muito boa para treinar lógica de programação. Eu gostei porque os problemas me obrigaram a pensar antes de codar, e isso me ajudou a perceber que resolver desafios não é só escrever código, mas entender o problema com calma.

O que eu mais gostei foi ver que, depois de entender a lógica, o código ficava bem menor do que parecia no começo.

O mais difícil foi ter paciência para interpretar cada detalhe do enunciado e não tentar sair codando sem pensar.

No geral, esse desafio me ajudou a ganhar mais confiança para praticar problemas de programação competitiva e reforçou minha vontade de continuar evoluindo em TypeScript e lógica.
