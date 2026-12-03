const emailLink = document.getElementById("email-link");
const email = emailLink.href.slice("mailto:".length);
const emailButton = document.createElement("button");
emailButton.type = "button";
emailButton.setAttribute("aria-label", "Copy email address");
emailButton.title = "Copy " + email;
emailButton.append(...emailLink.childNodes);
emailLink.replaceWith(emailButton);

const emailFeedback = document.querySelector(".email-feedback");
let emailFeedbackTimer;
emailButton.addEventListener("click", async () => {
  clearTimeout(emailFeedbackTimer);
  try {
    await navigator.clipboard.writeText(email);
  } catch {
    emailFeedback.textContent = email;
    const range = document.createRange();
    range.selectNodeContents(emailFeedback);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    if (!document.execCommand?.("copy")) return;
    selection.removeAllRanges();
  }
  emailFeedback.textContent = "Email copied";
  clearTimeout(emailFeedbackTimer);
  emailFeedbackTimer = setTimeout(() => { emailFeedback.textContent = ""; }, 2200);
});

const filters = document.querySelector(".filters");
const papers = [...document.querySelectorAll(".publication-list li")];
const statusLine = document.getElementById("filter-status");

filters.hidden = false;
filters.addEventListener("click", (event) => {
  const selected = event.target.closest("button[data-filter]");
  if (!selected) return;

  for (const button of filters.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button === selected));
  }

  const topic = selected.dataset.filter;
  for (const paper of papers) {
    paper.hidden = topic !== "all" && !paper.dataset.topics.split(" ").includes(topic);
  }
  const count = papers.filter((paper) => !paper.hidden).length;
  statusLine.textContent = `${count} publications shown.`;
});

for (const citation of document.querySelectorAll(".citation")) {
  const box = citation.querySelector(".citation-box");
  const code = box.querySelector("code");
  const toolbar = document.createElement("div");
  toolbar.className = "citation-toolbar";
  const feedback = document.createElement("span");
  feedback.setAttribute("role", "status");
  const copy = document.createElement("button");
  copy.type = "button";
  copy.textContent = "Copy";
  copy.setAttribute("aria-label", "Copy BibTeX");
  toolbar.append(feedback, copy);
  box.prepend(toolbar);

  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      feedback.textContent = "Copied";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      feedback.textContent = "Citation selected. Use your browser’s Copy command.";
    }
  });
  citation.addEventListener("toggle", () => { feedback.textContent = ""; });
}
