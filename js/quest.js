// "Run my story": each stage is a test case; clicking Run submits it and shows a verdict.
const stages = [
  ["Scratch", "School", "Where I first wrote a program.", "Accepted"],
  ["Python", "Self-taught", "Moved from blocks to real code.", "Accepted"],
  ["C++", "Competitive programming", "The language I use for contest problems.", "Accepted"],
  ["RFO, grade 9", "National Olympiad in Informatics", "Silver medal.", "Silver medal"],
  ["RFO, grade 10", "National Olympiad in Informatics", "Silver medal again.", "Silver medal"],
  ["RFO, grade 11", "National Olympiad in Informatics", "Gold medal.", "Gold medal"],
  ["APIO 2025 and 2026", "Asian-Pacific Informatics Olympiad", "Two years in a row.", "Accepted"],
  ["ADA University", "Computer Science, year 1", "Current stage. Still running.", "Accepted"]
];
const list = document.getElementById("levels"), bar = document.querySelector(".bar > div"),
      out = document.getElementById("verdict"), score = document.getElementById("score");
let done = 0;
stages.forEach(([name, sub, note, result]) => {
  const li = document.createElement("li");
  li.innerHTML = `<div><strong>${name}</strong><small>${sub}</small></div><button type="button">Run</button>`;
  const btn = li.querySelector("button");
  btn.addEventListener("click", () => {
    if (li.classList.contains("done")) return;
    li.classList.add("done"); btn.textContent = result; done++;
    bar.style.width = (done / stages.length * 100) + "%";
    score.textContent = `${done}/${stages.length} stages passed`;
    out.textContent = done === stages.length
      ? "All tests passed. See what my team built on the Projects page."
      : `${name}: ${note}`;
  });
  list.appendChild(li);
});
