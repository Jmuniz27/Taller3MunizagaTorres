// Juan Munizaga
// Seccion 1

function mostrarResultadoCalculadora(resultado){
    const elementoResultado = document.getElementById('resultado-calculadora');
    elementoResultado.textContent = resultado;
}

function validarCampos(Num1, Num2){
    if(Num1 === '' || Num2 === ''){
        return {valido : false, mensaje : 'Ambos campos son obligatorios.'};
    }
    return {valido : true};
}

function validarDivision(Num2){
    if(Num2 === 0){
        return {valido : false, mensaje : 'No se puede dividir por cero.'};
    }
    return {valido : true};
}

function realizarOperacion(operacion){
    const input1 = parseFloat(document.getElementById('Num1').value);
    const input2 = parseFloat(document.getElementById('Num2').value);

    let resultado;

    const validacionCampos = validarCampos(input1, input2);

    if(!validacionCampos.valido){
        mostrarResultadoCalculadora(validacionCampos.mensaje);
        return;
    }

    switch(operacion){
        case 'sumar':
            resultado = input1 + input2;
            break;
        case 'restar':
            resultado = input1 - input2;
            break;
        case 'multiplicar':
            resultado = input1 * input2;
            break;
        case 'dividir':
            const validacionDivision = validarDivision(input2);
            if(!validacionDivision.valido){
                mostrarResultadoCalculadora(validacionDivision.mensaje);
                return;
            }
            resultado = input1 / input2;

            break;
    }
    mostrarResultadoCalculadora(`El resultado es: ${resultado}`);

}

document.getElementById('sumar').addEventListener('click', function(){
    realizarOperacion('sumar');
});

document.getElementById('restar').addEventListener('click', function(){
    realizarOperacion('restar');
});
document.getElementById('multiplicar').addEventListener('click', function(){
    realizarOperacion('multiplicar');
});
document.getElementById('dividir').addEventListener('click', function(){
    realizarOperacion('dividir');
});

// Seccion 2
function validarCamposVacios(nombre, email, contrasena){
    if(nombre === '' || email === '' || contrasena === ''){
        return {valido : false, mensaje : 'Todos los campos son obligatorios.'};
    }
    return {valido : true};
}

function validarNombre(nombre){
    if (nombre.length < 3) {
        return {valido : false, mensaje : 'El nombre debe tener al menos 3 caracteres.'};
    }
    return {valido : true};
}

function validarContrasena(contrasena){
    if (contrasena.length < 6) {
        return {valido : false, mensaje : 'La contraseña debe tener al menos 6 caracteres.'};
    }
    return {valido : true};
}

function validarEmail(email){
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!regexEmail.test(email)){
        return {valido : false, mensaje : 'El correo electrónico no es válido.'};
    }
    return {valido : true};
}
function mostrarResultadoFormulario(mensaje, esError){
    const elementoResultado = document.getElementById('formMessage');
    elementoResultado.textContent = mensaje;

    if(esError){
        elementoResultado.style.color = 'red';
    }else{
        elementoResultado.style.color = 'green';
    }
}

function procesarFormulario(event){
    event.preventDefault();
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const contrasena = document.getElementById('password').value;

    const validacionVacios = validarCamposVacios(nombre, email, contrasena);
    if(!validacionVacios.valido){
        mostrarResultadoFormulario(validacionVacios.mensaje, true);
        return;
    }
    const validacionNombre = validarNombre(nombre);
    if(!validacionNombre.valido){
        mostrarResultadoFormulario(validacionNombre.mensaje, true);
        return;
    }
    const validacionEmail = validarEmail(email);
    if(!validacionEmail.valido){
        mostrarResultadoFormulario(validacionEmail.mensaje, true);
        return;
    }

    const validacionContrasena = validarContrasena(contrasena);
    if(!validacionContrasena.valido){
        mostrarResultadoFormulario(validacionContrasena.mensaje, true);
        return;
    }
    mostrarResultadoFormulario('Formulario enviado correctamente.', false);

}

document.getElementById('registroForm').addEventListener('submit', procesarFormulario);

// seccion 3
function calculadoraDiferenciaDias(fecha1, fecha2){
    const primerFecha = new Date(fecha1);
    const segundaFecha = new Date(fecha2);
    const diferenciaTiempo = Math.abs(segundaFecha - primerFecha);
    const diferenciaDias = Math.ceil(diferenciaTiempo / (1000 * 60 * 60 * 24));
    return diferenciaDias;
}

function mostrarResultadoDias(mensaje){
    const elementoResultado = document.getElementById('resultado-fechas');
    elementoResultado.textContent = mensaje;
}

function procesarFechas(event){
    event.preventDefault();
    const fecha1 = document.getElementById('fechaInicio').value;
    const fecha2 = document.getElementById('fechaFin').value;

    if(fecha1 === '' || fecha2 === ''){
        mostrarResultadoDias('Ambas fechas son obligatorias.');
        return;
    }

    const diferenciaDias = calculadoraDiferenciaDias(fecha1, fecha2);
    mostrarResultadoDias(`La diferencia es de ${diferenciaDias} días.`);
}

document.getElementById('calcularDiferencia').addEventListener('click', procesarFechas);