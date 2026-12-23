const readline = require("readline");
const questions = require("./questions");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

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
  if (current >= questions.length) {
    const score = points;
    console.log(`Score: ${score}/${questions.length}`);
    if (score === questions.length) {
      console.log("Bravo!");
    }
    rl.close();
    return;
  }

  const question = questions[current];
  console.log(`${current + 1}/${questions.length}`);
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

askNext();
