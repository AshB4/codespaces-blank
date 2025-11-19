function calculateGrades() {

  let StudentName = document.getElementById("studentName").value;
  let Grade1 = Number(document.getElementById("grade1").value);
  let Grade2 = Number(document.getElementById("grade2").value);
  let Grade3 = Number(document.getElementById("grade3").value);

  let TotalOfGrades = Grade1 + Grade2 + Grade3;
  let AvgOfGrades = TotalOfGrades / 3;

  document.getElementById("averageDisplay").innerText = AvgOfGrades.toFixed(2) + "%";

  if (AvgOfGrades > 70) {
    document.getElementById("resultText").innerText =
      `Congratulations ${StudentName}, you passed!`;
  } else {
    document.getElementById("resultText").innerText =
      `Keep practicing ${StudentName}.`;
  }
}
