// Quiz page — questions are just data up top, rest is form + scoring.

const quizQuestions = [
  {
    id: "q1",
    prompt: "What kind of work sounds best?",
    options: [
      { label: "Business apps and internal systems", tags: ["computer-information-technology", "web-programming-design"] },
      { label: "Animation, film, or themed spaces", tags: ["animation-visual-effects", "themed-entertainment-design"] },
      { label: "Security and networks", tags: ["cybersecurity", "computing-infrastructure-network-engineering"] },
      { label: "Data and modeling", tags: ["data-analytics-technologies-and-applications"] }
    ]
  },
  {
    id: "q2",
    prompt: "On a team you usually…",
    options: [
      { label: "Keep schedules and requirements straight", tags: ["computer-information-technology", "computing-infrastructure-network-engineering"] },
      { label: "Own design and UX", tags: ["ux-design", "themed-entertainment-design"] },
      { label: "Write the interactive code", tags: ["web-programming-design", "game-development"] },
      { label: "Work from evidence and metrics", tags: ["data-analytics-technologies-and-applications", "cybersecurity"] }
    ]
  },
  {
    id: "q3",
    prompt: "You’d rather go deep on…",
    options: [
      { label: "Networks, servers, cloud", tags: ["computing-infrastructure-network-engineering"] },
      { label: "Visual and motion work", tags: ["animation-visual-effects", "game-development"] },
      { label: "Websites and full-stack apps", tags: ["web-programming-design", "computer-information-technology"] },
      { label: "Research and interface design", tags: ["ux-design"] }
    ]
  },
  {
    id: "q4",
    prompt: "Pick a problem:",
    options: [
      { label: "Respond to or prevent an attack", tags: ["cybersecurity"] },
      { label: "Design a ride or walkthrough", tags: ["themed-entertainment-design"] },
      { label: "Ship a game mechanic", tags: ["game-development"] },
      { label: "Clean data and train a model", tags: ["data-analytics-technologies-and-applications"] }
    ]
  },
  {
    id: "q5",
    prompt: "Users mostly see you as…",
    options: [
      { label: "The person testing prototypes", tags: ["ux-design"] },
      { label: "The one keeping systems up", tags: ["computer-information-technology", "cybersecurity"] },
      { label: "The one shipping the site or app", tags: ["web-programming-design"] },
      { label: "The one on games or visuals", tags: ["animation-visual-effects", "game-development", "themed-entertainment-design"] }
    ]
  },
  {
    id: "q6",
    prompt: "Which elective sounds least painful?",
    options: [
      { label: "Offensive security lab", tags: ["cybersecurity"] },
      { label: "UX research studio", tags: ["ux-design"] },
      { label: "Game engine workshop", tags: ["game-development"] },
      { label: "Data warehousing", tags: ["data-analytics-technologies-and-applications"] }
    ]
  },
  {
    id: "q7",
    prompt: "Where do you want to work day to day?",
    options: [
      { label: "Studio with artists", tags: ["animation-visual-effects", "themed-entertainment-design"] },
      { label: "SOC or security team", tags: ["cybersecurity"] },
      { label: "Product engineering", tags: ["computer-information-technology", "web-programming-design"] },
      { label: "Network or infra ops", tags: ["computing-infrastructure-network-engineering"] }
    ]
  },
  {
    id: "q8",
    prompt: "What do you want to be true at the end of the day?",
    options: [
      { label: "Systems stayed reliable", tags: ["computer-information-technology", "computing-infrastructure-network-engineering"] },
      { label: "Shipped something people liked using", tags: ["ux-design", "web-programming-design"] },
      { label: "Built something people felt", tags: ["game-development", "themed-entertainment-design", "animation-visual-effects"] },
      { label: "Found something in the numbers", tags: ["data-analytics-technologies-and-applications"] }
    ]
  },
  {
    id: "q9",
    prompt: "Math and stats?",
    options: [
      { label: "Bring it on", tags: ["data-analytics-technologies-and-applications"] },
      { label: "Okay if it’s mostly systems", tags: ["computing-infrastructure-network-engineering", "computer-information-technology"] },
      { label: "Okay if it’s puzzles and security", tags: ["cybersecurity"] },
      { label: "Rather draw and design", tags: ["ux-design", "animation-visual-effects", "themed-entertainment-design", "game-development"] }
    ]
  },
  {
    id: "q10",
    prompt: "Portfolio piece you’d actually show:",
    options: [
      { label: "Network design doc", tags: ["computing-infrastructure-network-engineering", "cybersecurity"] },
      { label: "Deployed web app", tags: ["web-programming-design", "computer-information-technology"] },
      { label: "Interface case study", tags: ["ux-design"] },
      { label: "Game or motion piece", tags: ["game-development", "animation-visual-effects", "themed-entertainment-design"] }
    ]
  }
];

function renderQuizForm() {
  const form = document.getElementById("quiz-form");

  const questionsHtml = quizQuestions
    .map((question, index) => {
      const optionsHtml = question.options
        .map((option, optionIndex) => {
          const inputId = `${question.id}-${optionIndex}`;
          return `
            <div class="form-check mb-2">
              <input
                class="form-check-input"
                type="radio"
                name="${question.id}"
                id="${inputId}"
                value="${optionIndex}"
              />
              <label class="form-check-label" for="${inputId}">${option.label}</label>
            </div>`;
        })
        .join("");

      return `
        <div class="col-12">
          <fieldset class="question-card">
            <legend class="h6 mb-3">${index + 1}. ${question.prompt}</legend>
            ${optionsHtml}
          </fieldset>
        </div>`;
    })
    .join("");

  form.innerHTML = `
    <div class="row g-3 mb-4">
      ${questionsHtml}
    </div>
    <div class="d-flex flex-wrap gap-2">
      <button class="btn btn-primary" type="submit">Submit</button>
      <button class="btn btn-outline-secondary" type="button" id="reset-quiz">Reset</button>
    </div>
  `;

  document.getElementById("reset-quiz").addEventListener("click", () => {
    form.reset();
    const result = document.getElementById("quiz-result");
    result.className = "alert d-none mt-4 mb-0";
    result.textContent = "";
  });
}

function computeRecommendation(formData) {
  const scores = {};
  for (const m of majors) scores[m.id] = 0;

  for (const question of quizQuestions) {
    const selected = formData.get(question.id);
    if (selected === null) continue;
    const option = question.options[Number(selected)];
    for (const majorId of option.tags) scores[majorId] += 1;
  }

  const ranked = [...majors].sort((a, b) => scores[b.id] - scores[a.id]);
  return { topMajor: ranked[0], runnerUp: ranked[1] };
}

renderQuizForm();

document.getElementById("quiz-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const { topMajor, runnerUp } = computeRecommendation(new FormData(event.currentTarget));
  const result = document.getElementById("quiz-result");

  result.className = "alert alert-success mt-4 mb-0";
  result.innerHTML = `
    <strong>Top pick:</strong> ${topMajor.name}<br />
    <span>${topMajor.description}</span><br />
    <span class="d-inline-block mt-2"><strong>Second:</strong> ${runnerUp.name}</span>
  `;
});
