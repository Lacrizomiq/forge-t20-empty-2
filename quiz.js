const readline = require("readline");
const questions = require("./questions");

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const lines = [];
let waiting = null;

rl.on("line", (line) => {
  if (waiting) {
    const resolve = waiting;
    waiting = null;
    resolve(line);
  } else {
    lines.push(line);
  }
});
rl.on("close", () => {
  if (waiting) waiting(null);
});

function ask(prompt) {
  process.stdout.write(prompt);
  if (lines.length) return Promise.resolve(lines.shift());
  return new Promise((resolve) => {
    waiting = resolve;
  });
}

async function main() {
  let score = 0;
  for (let i = 0; i < questions.length; i++) {
    const { question, choices, answer } = questions[i];
    console.log(`\nQuestion ${i + 1}/${questions.length} : ${question}`);
    choices.forEach((c, j) => console.log(`  ${j + 1}. ${c}`));

    let pick;
    for (;;) {
      const input = await ask("Votre réponse (1-3) : ");
      if (input === null) {
        console.log("\nQuiz interrompu.");
        rl.close();
        return;
      }
      pick = Number(input.trim());
      if (Number.isInteger(pick) && pick >= 1 && pick <= choices.length) break;
      console.log("Entrez 1, 2 ou 3.");
    }

    if (pick - 1 === answer) {
      score++;
      console.log("Correct !");
    } else {
      console.log(`Faux. La bonne réponse était : ${choices[answer]}.`);
    }
  }
  console.log(`\nScore : ${score}/${questions.length}`);
  rl.close();
}

main();
