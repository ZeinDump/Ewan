const state = { name: "", step: 0 };

const overlay = document.getElementById("nameOverlay");
const nameInput = document.getElementById("nameInput");
const startBtn = document.getElementById("startBtn");

const steps = document.querySelectorAll(".step");
const greetingText = document.getElementById("greetingText");
const finalMessage = document.getElementById("finalMessage");

const heartBtn = document.getElementById("heartBtn");
const choiceBtns = document.querySelectorAll(".choiceBtn");
const continueBtn = document.getElementById("continueBtn");

function showStep(stepNumber) {
  steps.forEach(step => step.classList.remove("active"));
  const current = document.getElementById(`step${stepNumber}`);
  if (current) current.classList.add("active");
  state.step = stepNumber;
}

startBtn.addEventListener("click", () => {
  const value = nameInput.value.trim();
  if (!value) return;

  state.name = value;
  overlay.classList.remove("active");

  greetingText.textContent = `Hi, ${state.name}.`;
  showStep(1);
  setTimeout(() => showStep(2), 3500);
});

heartBtn.addEventListener("click", () => showStep(3));

choiceBtns.forEach(btn => btn.addEventListener("click", () => showStep(4)));

continueBtn.addEventListener("click", () => {
  finalMessage.textContent = `Just wanted to give you this edible flowers, ${state.name}.`;
  showStep(5);
});
