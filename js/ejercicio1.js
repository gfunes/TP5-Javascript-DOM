let numeroMagico = null;

const btnComenzar = document.getElementById("btnComenzar");
const btnEnviar = document.getElementById("btnEnviar");
const inputNumero = document.getElementById("numeroInput");
const juegoDiv = document.getElementById("juego");
const mensajeFinal = document.getElementById("mensajeFinal");
const volverInicio=document.getElementById("VolverInicio");

btnComenzar.addEventListener("click", () => {
  numeroMagico = Math.floor(Math.random() * 50) + 1; // número entre 1 y 50

  juegoDiv.classList.remove("d-none");
  inputNumero.value = "";
  alert("Se generó un número entre 1 y 50. ¡Adivina!");
  console.log("Número mágico:", numeroMagico); 
  btnComenzar.classList.add("disabled")// para pruebas
});


btnEnviar.addEventListener("click", () => {
  const valor = parseInt(inputNumero.value);

  
  if (valor === numeroMagico) {
    mensajeFinal.textContent = "¡Felicidades! Adivinaste el número mágico.";
    mensajeFinal.classList.remove("d-none");
    volverInicio.classList.remove("d-none");
    
  } else if (valor > numeroMagico) {
    alert("No acertaste. El número es menor.");
  } else {
    alert("No acertaste. El número es mayor.");
  }
  
});
