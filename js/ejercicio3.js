     const tarea = document.getElementById("tarea");
    const boton = document.getElementById("BtnTarea");
    const lista = document.getElementById("listaTareas");


    boton.addEventListener("click", () => {
        console.log(tarea.value)
        const texto = tarea.value;

       // if (texto === "") return;

        // Crear elemento li
        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";
        li.textContent = texto;

        // Crear botón eliminar
        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        btnEliminar.className = "btn btn-danger btn-sm";

        
        btnEliminar.addEventListener("click", () => {
            li.remove();
        });

        li.appendChild(btnEliminar);
        lista.appendChild(li);

        tarea.value = "";
    });