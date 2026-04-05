const fecha = document.getElementById("fecha")
const hora = document.getElementById('reloj')

setInterval( ()=>{
  const fecha = new Date()
  const segundos = (fecha.getSeconds() < 10) ? '0'+fecha.getSeconds() : fecha.getSeconds()
  hora.innerHTML = `${fecha.getHours()} : ${fecha.getMinutes()} : ${segundos}`
  
  // console.log(fecha)
}, 1000)

const ahora = new Date()
const opciones ={weekday: 'long', year :'numeric' , month :'long', day: 'numeric' };
const fechaFormateada = ahora.toLocaleDateString('es-ES', opciones)
fecha .innerHTML= `${fechaFormateada}`