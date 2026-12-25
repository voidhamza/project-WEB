let correctLetters = ["b", "c", "d", "a", "b", "c", "d", "a", "c", "b", "a", "c", "d"];

let correctTexts = [
  "&lt;h1&gt;",
  "&lt;a&gt;",
  "alt",
  "&lt;nav&gt;",
  "Cascading Style Sheets",
  "color",
  ".box",
  "content, padding, border, margin",
  "fixed",
  "const",
  "document.getElementById()",
  "onclick",
  "==="
];

let form = document.getElementById("quizForm");
let result = document.getElementById("result");

form.onsubmit = function (event) {
  event.preventDefault();

  let score = 0;
  let answersList = "";

  for (let i = 0; i < correctLetters.length; i++) {
    let picked = document.querySelector('input[name="q' + i + '"]:checked');
    let number = i + 1;

    if (picked != null && picked.value == correctLetters[i]) {
      score = score + 1;
      answersList = answersList + '<li class="text-success">Question ' + number + ": correct (" + correctTexts[i] + ")</li>";
    } else {
      answersList = answersList + '<li class="text-danger">Question ' + number + ": wrong. The correct answer is " + correctTexts[i] + "</li>";
    }
  }

  let message = "";
  if (score >= 10) {
    message = "Great job!";
  } else if (score >= 7) {
    message = "Good, but you can do better.";
  } else {
    message = "Keep practicing, you can do it.";
  }

  result.innerHTML = "<h3>Your score: " + score + " / " + correctLetters.length + "</h3>" + "<p>" + message + "</p>" + "<ul>" + answersList + "</ul>";
  result.className = "alert alert-info mt-4";
};
