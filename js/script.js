//=============CALCULADORA==================

function obtenerNumeros(){
    const n1= document.getElementById("num1").value;
    const n2= document.getElementById("num2").value;
    if (n1=== "" || n2 === ""){
        mostrarResultado("resultadosCalc", "Los campos no pueden estar vacíos", true);
        return null;

    }
    
    return [parseFloat(n1),parseFloat(n2)];
}

function mostrarResultado(id, mensaje, error=false){
    const p= document.getElementById(id);

    p.textContent= mensaje;
    p.className= error? "error": "exito"
}

function sumar(){
    const nums= obtenerNumeros();
    if (!nums) return;
    mostrarResultado("resultadosCalc","Resulatdo: " + (nums[0]+ nums[1]));
}

function restar(){
    const nums= obtenerNumeros();
    if (!nums) return;
    mostrarResultado("resultadosCalc","Resulatdo: " + (nums[0]- nums[1]));
}

function multiplicar(){
    const nums= obtenerNumeros();
    if (!nums) return;
    mostrarResultado("resultadosCalc","Resulatdo: " + (nums[0]* nums[1]));
}

function dividir(){
    const nums= obtenerNumeros();
    if (!nums) return;
    if(nums[1]===0){
        mostrarResultado("resultadosCalc","No se puede dividir para cero");
        return;
    }
    mostrarResultado("resultadosCalc","Resulatdo: " + (nums[0]/ nums[1]));
}

document.getElementById("btnSumar").addEventListener('click', sumar);
document.getElementById("btnRestar").addEventListener('click', restar);
document.getElementById("btnMultiplicar").addEventListener('click', multiplicar);
document.getElementById("btnDividir").addEventListener('click', dividir);


//=============FORMULARIO==================

function validarFormulario(){
    const nombre= document.getElementById("nombre").value.trim();
    const correo= document.getElementById("correo").value.trim();
    const contrasena= document.getElementById("contrasena").value.trim();
    const fecha= document.getElementById("fechaNac").value.trim();

    if (!nombre ||! correo  ||!  contrasena ||!fecha ){
        mostrarResultado("mensajeForm", "Todos los campos son obligatorios", true);
        return;
    }
    if (nombre.length<3){
        mostrarResultado("mensajeForm", "El nombre debe tener al menos 3 caracteres", true);
        return;
    }
    if(contrasena.length <6){
        mostrarResultado("mensajeForm", "La contraseña debe tener al menos 6 caracteres", true);
        return;
    }
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)){
        mostrarResultado("mensajeForm", "El formato del correo es incorrecto", true);
        return;
    }
    mostrarResultado("mensajeForm", "Registro exitoso",false);
}

const form = document.getElementById("formRegistro");
form.addEventListener("submit", function(e){
    e.preventDefault();
    validarFormulario();
}); 

//=============DIFERENCIA DE FECHAS==================

function calcularDiferenciaFechas(){
    const f1= document.getElementById("fecha1").value;
    const f2= document.getElementById("fecha2").value;

    if(!f1 || !f2){
        mostrarResultado("resultadoFechas","Seleccione ambas fechas", true);
        return;
    }
    const fecha1= new Date(f1)
    const fecha2= new Date(f2)

    const diferencia= Math.abs(fecha2-fecha1);
    const dias = Math.floor(diferencia/(1000* 60* 60 *24));
    mostrarResultado("resultadoFechas", "Diferencia: "+ dias + " días")

}

document.getElementById("btnCalcularFechas").addEventListener("click", calcularDiferenciaFechas);