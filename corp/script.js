const durationInput = document.querySelector("#duration");
const calculateButton = document.querySelector("#calculate");
const onboardDays = document.querySelector("#onboardDays");
const earthYears = document.querySelector("#earthYears");
const earthDays = document.querySelector("#earthDays");
const quickButtons = document.querySelectorAll(".quick-options button");

function normalizeDays(value) {
  const days = Number.parseInt(value, 10);
  if (Number.isNaN(days) || days < 1) {
    return 1;
  }
  return days;
}

function updateActiveButton(days) {
  quickButtons.forEach((button) => {
    button.classList.toggle("active", Number(button.dataset.days) === days);
  });
}

function calculate() {
  const days = normalizeDays(durationInput.value);
  durationInput.value = days;
  const years = days * 160 / 365;
  const totalDays = days * 160;
  onboardDays.textContent = days.toLocaleString("en-US");
  earthYears.textContent = years.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  earthDays.textContent = `≈ ${totalDays.toLocaleString("en-US")} days`;
  updateActiveButton(days);
}

quickButtons.forEach((button) => {
  button.addEventListener("click", () => {
    durationInput.value = button.dataset.days;
    calculate();
  });
});

calculateButton.addEventListener("click", calculate);
