const personas = [];



// metodos

function cargaDatos(e) {
  e.preventDefault();
console.log(nombre)
const persona = {
    nombre: document.getElementById("nombre").value,
    edad: parseInt(document.getElementById("edad").value),
    dni: document.getElementById("dni").value,
    sexo: document.getElementById("sexo").value,
    peso: document.getElementById("peso").value,
    altura: document.getElementById("altura").value,
    anioNac: document.getElementById("anionac").value,
  };
  personas.push(persona)
  console.log(personas);
  }

  function mostarGeneracion (anioNac) {
    switch (true) {
      case this.anioNac <= 1948:
        pantalla.innerHTML += `<p>${personas.nombre} nacio dentro de la generacion Silenciosa y su rasgo carasteristco es la Austeridad</p>`;
        break;
      case this.anioNac > 1948 && this.anioNac <= 1969:
        pantalla.innerHTML += `<p>${personas.nombre} nacio en la llamada Generacion Baby Boom y su rasgo carasteristco es la Ambicion</p>`;
        break;
      case this.anioNac > 1969 && this.anioNac <= 1980:
        pantalla.innerHTML += `<p>${personas.nombre} nacio en la Generacion X y su rasgo carasteristco es la Obsesion por el Exito</p>`;
        break;
      case this.anioNac > 1980 && this.anioNac <= 1993:
        pantalla.innerHTML += `<p>${personas.nombre} nacio en la Generacion Y 'millennials' y su rasgo carasteristco es la Frustracion</p>`;
        break;
      case this.anioNac > 1994 && this.anioNac <= 2010:
        pantalla.innerHTML += `<p>${personas.nombre} nacio en la Generacion Z y su rasgo carasteristco es la Irrelevancia</p>`;
        break;
      case this.anioNac > 2011 && this.anioNac <= 2024:
        pantalla.innerHTML += `<p>${personas.nombre} nacio dentro de la Generacion Alfa  y su rasgo carasteristco es la Hiperconectividad</p>`;
        break;
      case this.anioNac > 2025 && this.anioNac <= 2039:
        pantalla.innerHTML += `<p>${personas.nombre} nacio dentro de la Generacion Beta y su rasgo carasteristco es la Adaptabilidad</p>`;
        break;

      default:
        console.log("nunca entro al case");
    }
  },
const formulario = document.getElementById("formDatos");
formulario.addEventListener("submit", cargaDatos);
btnMostarGen.addEventListener("click",BuscaGen)
