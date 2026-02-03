const numbers = document.querySelectorAll(".number");
const operators = document.querySelectorAll(".operator");
const equal = document.getElementById("equal");
const clear = document.getElementById("clear");
const display = document.querySelector(".display");

numbers.forEach((el) => {
  el.addEventListener("click", () => {
    if (display.textContent === "0") {
      display.textContent = "";
    } else {
      display.textContent += el.textContent;
    }
  });
});

operators.forEach((el) => {
  el.addEventListener("click", () => {
    let oper = display.textContent.slice(-1);
    if (oper === "+" || oper === "-" || oper === "*" || oper === "/") {
      return; 
    }
    display.textContent += el.textContent;
  });
});

equal.addEventListener("click", () => {
  display.textContent = eval(display.textContent);
});

clear.addEventListener("click", () => {
  display.textContent = "0";
});