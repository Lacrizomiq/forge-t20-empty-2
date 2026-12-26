const readline = require('node:readline');
const questions = require('./questions');

// Comparaison tolérante : casse, accents, article et ponctuation ignorés.
function normalize(text) {
  return text
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/^(?:la|le|les|l['’])\s*/, '')
    .replace(/[.!?]+$/, '')
    .trim();
}

// File d'attente de lignes : fonctionne au clavier comme avec une entrée redirigée.
function createPrompter(input = process.stdin, output = process.stdout) {
  const rl = readline.createInterface({ input, output });
  const queued = [];
  const waiting = [];
  let closed = false;

  rl.on('line', (line) => {
    const resolve = waiting.shift();
    if (resolve) resolve(line);
    else queued.push(line);
  });

  rl.on('close', () => {
    closed = true;
    while (waiting.length > 0) waiting.shift()(null);
  });

  return {
    async ask(prompt) {
      output.write(prompt);

      let line;
      if (queued.length > 0) {
        line = queued.shift();
      } else if (closed) {
        line = null;
      } else {
        line = await new Promise((resolve) => waiting.push(resolve));
      }

      // En entrée redirigée, readline n'affiche pas le retour à la ligne de la réponse.
      if (!input.isTTY) output.write('\n');
      return line;
    },
    close() {
      rl.close();
    },
  };
}

async function main() {
  const prompter = createPrompter();
  let score = 0;

  console.log(`Quiz sur les planètes — ${questions.length} questions`);
  console.log('');

  for (const [index, item] of questions.entries()) {
    const reply = await prompter.ask(`${index + 1}. ${item.question} `);

    if (reply === null) {
      console.log('Quiz interrompu avant la fin.');
      break;
    }

    if (normalize(reply) === normalize(item.answer)) {
      score += 1;
      console.log('Bonne réponse !');
    } else {
      console.log(`Mauvaise réponse. La réponse était : ${item.answer}.`);
    }
    console.log('');
  }

  prompter.close();
  console.log(`Score final : ${score}/${questions.length}`);
}

main();
