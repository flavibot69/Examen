function agregarTarea() {
    const input = document.getElementById('nuevaTarea');
    const lista = document.getElementById('listaTareas');
    let tareaTexto = input.value;

    
    if (tareaTexto.trim() === "") return;

    
    let li = document.createElement("li");
    
    
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    
    
    const span = document.createElement('span');
    span.textContent = tareaTexto; 
    span.style.marginLeft = "10px"; 

    
    checkbox.onchange = function() {
        if (checkbox.checked) {
            span.style.textDecoration = "line-through";
            span.style.color = "gray";
        } else {
            span.style.textDecoration = "none";
            span.style.color = "black";
        }
    };

    
    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "X";
    btnEliminar.className = "btn-eliminar";
    btnEliminar.style.marginLeft = "10px";
    btnEliminar.onclick = function() {
        
        li.remove();
    };

    
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(btnEliminar);

    
    lista.appendChild(li);

    // Limpiar input
    input.value = "";
}


function eliminarTarea(boton) {
    boton.parentElement.remove();
}
