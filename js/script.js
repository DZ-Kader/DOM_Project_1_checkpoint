// SELECT ELEMENTS
const plusBtns = document.querySelectorAll(".fa-plus-circle");
const minusBtns = document.querySelectorAll(".fa-minus-circle");
const deleteBtns = document.querySelectorAll(".fa-trash-alt");
const likeBtns = document.querySelectorAll(".fa-heart");

let quantities = document.querySelectorAll(".quantity");
let prices = document.querySelectorAll(".unit-price");
const total = document.querySelector(".total");


// FUNCTION TO UPDATE TOTAL
function updateTotal() {
  let sum = 0;

  // refresh elements after delete (important)
  quantities = document.querySelectorAll(".quantity");
  prices = document.querySelectorAll(".unit-price");

  for (let i = 0; i < prices.length; i++) {
    let price = parseFloat(prices[i].innerText);
    let qty = parseInt(quantities[i].innerText);

    sum += price * qty;
  }

  total.innerText = sum + " $";
}


// PLUS BUTTON
plusBtns.forEach((btn, i) => {
  btn.addEventListener("click", () => {
    quantities[i].innerText++;
    updateTotal();
  });
});


// MINUS BUTTON
minusBtns.forEach((btn, i) => {
  btn.addEventListener("click", () => {
    if (quantities[i].innerText > 0) {
      quantities[i].innerText--;
      updateTotal();
    }
  });
});


// DELETE BUTTON
deleteBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.closest(".card-body").remove(); // remove product
    updateTotal();
  });
});


// LIKE BUTTON (HEART)
likeBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("liked");
  });
});


// INITIAL TOTAL
updateTotal();