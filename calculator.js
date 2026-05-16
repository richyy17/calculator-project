const display = document.getElementById("display");
const history = document.getElementById("history");

let currentInput = "";

// show numbers/operators
function appendValue(value) {
  currentInput += value;
  display.innerText = currentInput;
}

// clear everything
function clearDisplay() {
  currentInput = "";
  history.innerText = "";
  display.innerText = "0";
}

// remove one character
function deleteLast() {
  currentInput = currentInput.slice(0, -1);

  if (currentInput === "") {
    display.innerText = "0";
  } else {
    display.innerText = currentInput;
  }
}

// calculate result
function calculate() {
  try {
    history.innerText = currentInput;

    let result = eval(currentInput);

    display.innerText = result;
    currentInput = result.toString();
  } catch {
    display.innerText = "Error";
    currentInput = "";
  }
}

// keyboard support
document.addEventListener("keydown", function (event) {
  const key = event.key;

  // numbers
  if (
    (key >= "0" && key <= "9") ||
    key === "." ||
    key === "+" ||
    key === "-" ||
    key === "*" ||
    key === "/" ||
    key === "%"
  ) {
    appendValue(key);
  }

  // enter = calculate
  else if (key === "Enter") {
    calculate();
  }

  // backspace = delete
  else if (key === "Backspace") {
    deleteLast();
  }

  // escape = clear
  else if (key === "Escape") {
    clearDisplay();
  }
});