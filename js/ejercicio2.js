const muestraGen = document.getElementById("muestraGen");
const person = [];

function cargaDatos(e) {
  e.preventDefault();
  const nombre = document.getElementById("nombre").value;
  const edad = parseInt(document.getElementById("edad").value);
  const dni = document.getElementById("dni").value;
  const sexo = document.getElementById("sexo").value;
  const peso = document.getElementById("peso").value;
  const altura = document.getElementById("altura").value;
  const anionac = parseInt(document.getElementById("anionac").value);

  const persona = {
    nombre: nombre,
    edad: edad,
    dni: dni,
    sexo: sexo,
    peso: peso,
    altura: altura,
    anionac: anionac,
  };
  muestraGen.innerHTML += `<p>${persona.anionac}</p>`;
  person.push(persona);
  
  
}
function mostrar() {
  alert("hola");
}
function mostarGeneracion() {
  console.log("desde la funcion mostrarGen");
  //console.log(persona)
  //const dato = persona.anionac
  console.log(dato); 
  switch (true) {
    case person.anionac <= 1948:
      muestraGen.innerHTML += `<p>${person.nombre} nacio dentro de la generacion Silenciosa y su rasgo carasteristco es la Austeridad</p>`;
      break;
    case person.anionac > 1948 && this.anionac <= 1969:
      muestraGen.innerHTML += `<p>${person.nombre} nacio en la llamada Generacion Baby Boom y su rasgo carasteristco es la Ambicion</p>`;
      break;
    case anionac > 1969 && anionac <= 1980:
      muestraGen.innerHTML += `<p>${person.nombre} nacio en la Generacion X y su rasgo carasteristco es la Obsesion por el Exito</p>`;
      break;
    case anionac > 1980 && anionac <= 1993:
      muestraGen.innerHTML += `<p>${person.nombre} nacio en la Generacion Y 'millennials' y su rasgo carasteristco es la Frustracion</p>`;
      break;
    case anionac > 1994 && anionac <= 2010:
      muestraGen.innerHTML += `<p>${person.nombre} nacio en la Generacion Z y su rasgo carasteristco es la Irrelevancia</p>`;
      break;
    case anionac > 2011 && anionac <= 2024:
      muestraGen.innerHTML += `<p>${person.nombre} nacio dentro de la Generacion Alfa  y su rasgo carasteristco es la Hiperconectividad</p>`;
      break;
    case anionac > 2025 && anionac <= 2039:
      muestraGen.innerHTML += `<p>${person.nombre} nacio dentro de la Generacion Beta y su rasgo carasteristco es la Adaptabilidad</p>`;
      break;

    default:
      console.log("nunca entro al case");
  }
}

// esMayorDeEdad() {
//     return this.edad >= 18 ? "Es mayor de edad." : "Es menor de edad.";
//  };
const formulario = document.getElementById("formDatos");

formulario.addEventListener("submit", cargaDatos);
const anionac = document.getElementById("anionac").value;

const dato = document.getElementById("datoanio").value;
console.log(dato)
btnGen.addEventListener("click", () => mostarGeneracion(dato));
//console.log(dato)
//console.log(anionac);
