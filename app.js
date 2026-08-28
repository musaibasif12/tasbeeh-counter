let count = 0;

const countDisplay = document.querySelector("#count");
const plusBtn = document.querySelector("#plus");
const minusBtn = document.querySelector("#minus");
const resetBtn = document.querySelector("#reset");

function myFunAdd() {
  count++;
  countDisplay.innerHTML = count;
}
function myFunSub() {
  if (count > 0) {
    count--;
    countDisplay.innerHTML = count;
  }
}
function myFunReset() {
  count = 0;
  countDisplay.innerHTML = count;
}
