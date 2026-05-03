// Majors page logic — cards, modal, catalog blocks. I escape text before dropping
// it into innerHTML so nothing weird in a course name breaks the markup.
function escapeHtml(text) {
  const el = document.createElement("div");
  el.textContent = text;
  return el.innerHTML;
}

function catalogPlanFor(id) {
  return typeof catalogPlans !== "undefined" ? catalogPlans[id] : undefined;
}

function formatRequiredCourse(courseLine) {
  const normalized = courseLine
    .trim()
    .replace(/(\d+)\s*cred\(s\)/gi, "$1 credits");
  const sep = normalized.indexOf(" - ");
  if (sep === -1) {
    return escapeHtml(normalized);
  }
  const code = normalized.slice(0, sep).trim();
  const detail = normalized.slice(sep + 3).trim();
  return `<span class="course-row"><span class="course-code">${escapeHtml(code)}</span><span class="course-detail">${escapeHtml(detail)}</span></span>`;
}

function renderCatalogPlanHtml(plan) {
  const list = (items) =>
    items.length
      ? `<ul class="catalog-plan-list list-unstyled mb-2">${items.map((x) => `<li class="catalog-plan-item">${escapeHtml(x)}</li>`).join("")}</ul>`
      : "";

  const sample = plan.samplePlan
    .map(
      (block) => `
      <div class="sample-plan-term mb-3">
        <p class="small fw-semibold mb-2">${escapeHtml(block.term)} · ${block.credits} credits</p>
        ${list(block.lines)}
      </div>`
    )
    .join("");

  const additionalMajor =
    plan.additionalMajorCredits != null
      ? `<p class="small mb-2"><strong>${escapeHtml(plan.additionalMajorTitle)} (${plan.additionalMajorCredits} credits).</strong> ${escapeHtml(plan.additionalMajorNote)}</p>`
      : "";

  const nonCredit = list(plan.nonCreditMajorLines || []);

  const deptSections = plan.deptRequirementSections
    .map(
      (sec) => `
      <h4 class="h6 fw-semibold mt-3 mb-2">${escapeHtml(sec.heading)}</h4>
      ${(sec.paragraphs || []).map((p) => `<p class="small mb-2">${escapeHtml(p)}</p>`).join("")}
      ${list(sec.items)}`
    )
    .join("");

  const pathways = (plan.pathwaySections || [])
    .map(
      (sec) => `
      <p class="small fw-semibold mt-3 mb-2">${escapeHtml(sec.title)}</p>
      ${list(sec.items)}`
    )
    .join("");

  const electiveText =
    plan.electiveDescription ||
    `Open electives, ${plan.electiveCredits} credits.`;

  const passNoPass = plan.passNoPass ? `<p class="small mb-2">${escapeHtml(plan.passNoPass)}</p>` : "";
  const transfer = plan.transfer ? `<p class="small mb-2">${escapeHtml(plan.transfer)}</p>` : "";

  return `
    <div class="catalog-plan border-top pt-3 mt-3">
      <h3 class="h6 text-uppercase text-secondary fw-semibold letter-spacing-sm mb-2">Plan of study · ${escapeHtml(String(plan.catalogYear))}</h3>
      <p class="small text-secondary mb-3">${escapeHtml(String(plan.creditTotal))} credits total.</p>
      <p class="small mb-3">${escapeHtml(plan.about)}</p>

      <h4 class="h6 fw-semibold mt-3 mb-2">${escapeHtml(plan.majorBlockTitle)}</h4>
      <p class="small mb-2"><strong>Required major courses (${plan.requiredMajorCredits} credits):</strong> listed above.</p>
      ${additionalMajor}
      ${nonCredit}

      ${deptSections}

      ${pathways}

      <h4 class="h6 fw-semibold mt-3 mb-2">Electives (${plan.electiveCredits} credits)</h4>
      <p class="small mb-2">${escapeHtml(electiveText)}</p>

      <h4 class="h6 fw-semibold mt-3 mb-2">Grades and policies</h4>
      ${list(plan.gradeRules)}
      <p class="small mb-2"><strong>GPA:</strong> ${escapeHtml(plan.gpaRule)}</p>
      <p class="small mb-2">${escapeHtml(plan.courseNote)}</p>
      ${passNoPass}
      ${transfer}

      <h4 class="h6 fw-semibold mt-3 mb-2">University requirements (summary)</h4>
      <p class="small mb-2">${escapeHtml(plan.universityCoreAreas[0])}</p>
      <p class="small mb-2">${escapeHtml(plan.civicsNote)}</p>
      <p class="small mb-2">${escapeHtml(plan.upperLevelNote)}</p>

      <h4 class="h6 fw-semibold mt-3 mb-2">Sample 4-year plan</h4>
      ${sample}

      <p class="small text-secondary mt-3 mb-0">${escapeHtml(plan.disclaimer)}</p>
    </div>`;
}

function renderCareersHtml(major) {
  if (!major.careers?.length) return "";
  const lis = major.careers.map((c) => `<li class="modal-career-item">${escapeHtml(c)}</li>`).join("");
  return `<div class="modal-careers mb-3"><p class="modal-section-label mb-2">Example careers</p><ul class="modal-career-list list-unstyled small mb-0">${lis}</ul></div>`;
}

function openMajorModal(majorId) {
  const major = majors.find((m) => m.id === majorId);
  if (!major) return;

  const plan = catalogPlanFor(majorId);

  document.getElementById("coursesModalLabel").textContent = plan
    ? `${major.name} (plan of study)`
    : `${major.name} (courses)`;

  document.getElementById("modal-major-description").textContent = major.description;

  const careersBlock = renderCareersHtml(major);

  const coursesUl = `<ul class="major-course-list list-unstyled">${major.courses
    .map((course) => `<li class="major-course-item">${formatRequiredCourse(course)}</li>`)
    .join("")}</ul>`;

  const lead = plan?.requiredCoursesLabel || "Required courses";

  document.getElementById("modal-courses-content").innerHTML = plan
    ? `${careersBlock}<div class="modal-course-section"><p class="modal-section-label mb-2">${escapeHtml(lead)}</p>${coursesUl}</div>${renderCatalogPlanHtml(plan)}`
    : `${careersBlock}<div class="modal-course-section">${coursesUl}</div>`;
}

(function () {
  const grid = document.getElementById("majors-grid");
  if (!grid) return;

  grid.innerHTML = majors
    .map(
      (major) => `
      <div class="col-12 col-md-6 col-lg-4">
        <article class="card major-card h-100">
          <img src="${major.image}" class="card-img-top" alt="${major.name}" loading="lazy" />
          <div class="card-body d-flex flex-column">
            <h3 class="h5 card-title">${major.name}</h3>
            <p class="card-text text-secondary">${major.description}</p>
            <button type="button"
              class="btn btn-dark mt-auto align-self-start js-explore-major"
              data-major-id="${major.id}"
              data-bs-toggle="modal"
              data-bs-target="#coursesModal"
            >
              ${catalogPlanFor(major.id) ? "Details" : "Courses"}
            </button>
          </div>
        </article>
      </div>`
    )
    .join("");

  grid.addEventListener("click", (event) => {
    const btn = event.target.closest(".js-explore-major");
    if (btn) openMajorModal(btn.dataset.majorId);
  });
})();
