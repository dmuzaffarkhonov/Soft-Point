const slider = document.getElementById("myRange");
const priceCloud = document.getElementById("priceCloud");

const prices = ["$0", "$50", "$80", "$130", "$160", "$190", "$210"];
const steps = prices.length;

function updateSlider() {
  const value = parseInt(slider.value) - 1;
  const percent = (value / (steps - 1)) * 100;

  slider.style.background = `linear-gradient(to right, #85FED6 0%, #4EDAAC ${percent}%, #f6f6f6 ${percent}%, #f6f6f6 100%)`;

  priceCloud.textContent = prices[value];

  priceCloud.style.left = `calc(${percent}% - 41px)`;
}

updateSlider();

slider.addEventListener("input", updateSlider);
