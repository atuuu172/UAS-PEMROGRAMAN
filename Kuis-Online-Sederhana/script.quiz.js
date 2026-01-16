const quizForm = document.getElementById("quizForm");
const result = document.getElementById("result");
const resetBtn = document.getElementById("resetBtn");

quizForm.addEventListener("submit", function (e) {
  e.preventDefault();

  let score = 0;

  const answers = {
    q1: "b",
    q2: "c",
    q3: "b",
    q4: "c",
    q5: "c"
  };

  for (let key in answers) {
    const selected = document.querySelector(`input[name="${key}"]:checked`);

    if (!selected) {
      result.textContent = "Harap jawab semua soal terlebih dahulu!";
      result.style.color = "yellow";
      return;
    }

    if (selected.value === answers[key]) {
      score += 20;
    }
  }

  if (score >= 70) {
    result.innerHTML =
      "Skor kamu: <strong>" + score + "</strong><br>" +
      "<span style='color:#22c55e;'>🎉 LULUS</span>";
  } else {
    result.innerHTML =
      "Skor kamu: <strong>" + score + "</strong><br>" +
      "<span style='color:#ef4444;'>😢 TIDAK LULUS</span>";
  }
});

resetBtn.addEventListener("click", function () {
  quizForm.reset();
  result.textContent = "";
});
