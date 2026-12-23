const readline = require("readline");
const questions = require("./questions");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

const shuffled = shuffle(questions);

let points = 0;
let current = 0;

function isCorrect(question, input) {
  const value = input.trim().toLowerCase();
  const goodIndex =
    typeof question.good === "number"
      ? question.good
      : question.answers.indexOf(question.good);

  if (value === question.answers[goodIndex].toLowerCase()) {
    return true;
  }

  const choice = Number(value);
  return (
    Number.isInteger(choice) &&
    choice >= 1 &&
    choice <= question.answers.length &&
    choice - 1 === goodIndex
  );
}

function askNext() {
  if (current >= shuffled.length) {
    const score = points;
    console.log(`Score: ${score}/${shuffled.length}`);
    if (score === shuffled.length) {
      console.log("Bravo!");
    }
    console.log("Goodbye!");
    rl.close();
    return;
  }

  const question = shuffled[current];
  console.log(`${current + 1}/${shuffled.length}`);
  console.log(question.text);
  question.answers.forEach((answer, index) => {
    console.log(`  ${index + 1}. ${answer}`);
  });

  rl.question("Your answer: ", (input) => {
    if (isCorrect(question, input)) {
      points += 1;
    }
    current += 1;
    askNext();
  });
}

console.log(`Welcome to the capitals quiz! There are ${shuffled.length} questions.`);
askNext();
