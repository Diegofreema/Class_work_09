const counter = document.getElementById('counterValue');
const decreaseButton = document.getElementById('decreaseButton');
const resetButton = document.getElementById('resetButton');
const increaseButton = document.getElementById('increaseButton');

let count = 0;

const onDecrease = () => {
  if (count > 0) {
    count--;
    counter.textContent = count;
  }
};
const onIncrease = () => {
  count++;
  counter.textContent = count;
};
const onReset = () => {
  count = 0;
  counter.textContent = count;
};

increaseButton.addEventListener('click', onIncrease);
resetButton.addEventListener('click', onReset);
decreaseButton.addEventListener('click', onDecrease);
