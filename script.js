const value = document.getElementById("value");
// console.log(value);

const buttons = document.getElementsByTagName("button");

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function (e) {
    valueTombol = e.target.innerHTML.trim();

    if (valueTombol == "C") {
      clear();
    } else if (valueTombol == "=") {
      value.value = operate();
    } else {
      value.value += valueTombol;
    }
  });
}

function clear() {
  value.value = "";
}

function operate() {
  const hasil = eval(value.value);
  return hasil;
}
