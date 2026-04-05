const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");
let hora = 00;
let minuto = 00;
let segundo = 00;
let cuenta = 00;

startBtn.addEventListener("click", function () {
  timer = true;
  InicioCrono();
});

stopBtn.addEventListener("click", function () {
  timer = false;
});
resetBtn.addEventListener("click", function () {
  timer = false;
  hora = 0;
  minuto = 0;
  segundo = 0;
  cuenta = 0;
  document.getElementById("hr").innerHTML = "00";
  document.getElementById("min").innerHTML = "00";
  document.getElementById("sec").innerHTML = "00";
  document.getElementById("count").innerHTML = "00";
});

function InicioCrono() {
  if (timer) {
    cuenta++;

    if (cuenta == 100) {
      segundo++;
      cuenta = 0;
    }

    if (segundo == 60) {
      minuto++;
      segundo = 0;
    }

    if (minuto == 60) {
      hora++;
      minuto = 0;
      segundo = 0;
    }

    let hrString = hora;
    let minString = minuto;
    let secString = segundo;
    let countString = cuenta;

    if (hora < 10) {
      hrString = "0" + hrString;
    }

    if (minuto < 10) {
      minString = "0" + minString;
    }

    if (segundo < 10) {
      secString = "0" + secString;
    }

    if (cuenta < 10) {
      countString = "0" + countString;
    }

    document.getElementById("hr").innerHTML = hrString;
    document.getElementById("min").innerHTML = minString;
    document.getElementById("sec").innerHTML = secString;
    document.getElementById("count").innerHTML = countString;
    setTimeout(InicioCrono, 10);
  }
}
