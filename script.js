const formulario = document.getElementById("formulario");

const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const password = document.getElementById("password");
const terminos = document.getElementById("terminos");

formulario.addEventListener("submit", function(e){

    e.preventDefault();

    let valido = true;

    limpiarErrores();

    if(nombre.value.trim() === ""){

        mostrarError(nombre,"Escribe tu nombre.");
        valido = false;

    }

    if(correo.value.trim() === ""){

        mostrarError(correo,"Ingresa un correo.");
        valido = false;

    }

    if(password.value.length < 6){

        mostrarError(password,"La contraseña debe tener mínimo 6 caracteres.");
        valido = false;

    }

    if(!terminos.checked){

        alert("Debes aceptar los términos y condiciones.");
        valido = false;

    }

    if(valido){

        alert("🌸 Registro realizado correctamente.");

        formulario.reset();

    }

});

function mostrarError(input,mensaje){

    input.nextElementSibling.innerText = mensaje;

}

function limpiarErrores(){

    document.querySelectorAll("small").forEach(texto=>{

        texto.innerText="";

    });

}