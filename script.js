const formulario =
document.getElementById("formulario");

formulario.addEventListener(
"submit",
function(e){

const nombre =
document.getElementById("nombre").value;

const password =
document.getElementById("password").value;

if(nombre.length < 3){

alert("Ingrese un nombre válido");
e.preventDefault();
return;
}

if(password.length < 8){

alert("La contraseña debe tener mínimo 8 caracteres");
e.preventDefault();
return;
}

alert("Registro exitoso");

});

const boton =
document.getElementById("mostrarInfo");

const info =
document.getElementById("info");

boton.addEventListener(
"click",
function(){

info.classList.toggle("oculto");

});