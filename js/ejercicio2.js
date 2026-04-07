const muestraGen = document.getElementById("muestraGen");

function cargaDatos(e) {
  e.preventDefault();
  //traigo los datos del formulario y los cargo en constantes
  const nombre = document.getElementById("nombre").value;
  const edad = parseInt(document.getElementById("edad").value);
  const dni = document.getElementById("dni").value;
  const sexo = document.getElementById("sexo").value;
  const peso = document.getElementById("peso").value;
  const altura = document.getElementById("altura").value;
  const anionac = parseInt(document.getElementById("anionac").value);

  //creo el objeto persona y le paso los atributos cargados en constantes
  const persona = {
    nombre,
    edad,
    dni,
    sexo,
    peso,
    altura,
    anionac,

    mostrarGeneracion: function () {
      let texto = ""; // return this.anionac
      const anio = this.anionac;
      switch (true) {
        case anio <= 1948:
          texto = `<p>${this.nombre} nacio dentro de la generacion Silenciosa y su rasgo carasteristco es la Austeridad</p>`;
          break;
        case anio > 1948 && anio <= 1969:
          texto = `<p>${this.nombre} nacio en la llamada Generacion Baby Boom y su rasgo carasteristco es la Ambicion</p>`;
          break;
        case anio > 1969 && anio <= 1980:
          texto = `<p>${this.nombre} nacio en la Generacion X y su rasgo carasteristco es la Obsesion por el Exito</p>`;
          break;
        case anio > 1980 && anio <= 1993:
          texto = `<p>${this.nombre} nacio en la Generacion Y 'millennials' y su rasgo carasteristco es la Frustracion</p>`;
          break;
        case anio >= 1994 && anio <= 2010:
          texto = `<p>${this.nombre} nacio en la Generacion Z y su rasgo carasteristco es la Irrelevancia</p>`;
          break;
        case anio > 2011 && anio <= 2024:
          texto = `<p>${this.nombre} nacio dentro de la Generacion Alfa  y su rasgo carasteristco es la Hiperconectividad</p>`;
          break;
        case anio > 2025 && anio <= 2039:
          texto = `<p>${this.nombre} nacio dentro de la Generacion Beta y su rasgo carasteristco es la Adaptabilidad</p>`;
          break;
        default:
          console.log("nunca entro al case");
      }
      return texto;
    },
    mostrarDatos: function () {
      return `<ul>
<li>Nombre: ${this.nombre}</li>
<li>Edad: ${this.edad} años</li>
<li>DNI: ${this.dni}</li>
<li>Año Nacimiento: ${this.anionac}</li>
<li>Sexo : ${this.sexo}</li>
<li>Peso : ${this.peso} kilos</li>
<li>Altura: ${this.altura}</li>
</ul>`;
    },
  };
  console.log(persona);
  // agrego los eventos a los botones del panel
  const btnGen = document.getElementById("btnGen");
  const btnDatos = document.getElementById("btnDatos");
  const btnenviar = document.getElementById("btnenviar");
  btnenviar.innerText = "Datos Cargados";
  btnenviar.classList.add("disabled");
  btnGen.classList.remove("d-none");
  btnDatos.classList.remove("d-none");
  btnGen.addEventListener("click", () => Generacion(persona));
  btnDatos.addEventListener("click", () => MostrarDatos(persona));
}

function Generacion(persona) {
  const PanelGeneracion = document.getElementById("panel");
  panel.classList.remove("d-none");
  PanelGeneracion.innerHTML = persona.mostrarGeneracion();
}
function MostrarDatos(persona) {
  const mostrarDatos = document.getElementById("muestraDatos");
  mostrarDatos.classList.remove("d-none");
  mostrarDatos.innerHTML = persona.mostrarDatos();
}
// variables globales
const formulario = document.getElementById("formDatos");

// manejador de eventos
formulario.addEventListener("submit", cargaDatos);
