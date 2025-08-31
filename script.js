const number = document.getElementById("number");
const randomBtn = document.querySelector(".random-button");

randomBtn.addEventListener("click", () => {
  let currentNumber = 0;
  currentNumber = Math.floor(Math.random() * 100);
  number.textContent = currentNumber;
});
