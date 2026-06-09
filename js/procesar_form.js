function validarFormulario() {
    // Captura de elementos del DOM
    let campoNombre = document.getElementById('input_nombre');
    let campoRut = document.getElementById('input_rut');
    let campoEmail = document.getElementById('input_email');
    let campoCv = document.getElementById('input_cv');
    let campoFechaNac = document.getElementById('inputFechaNac');
    let campoContrasena = document.getElementById('input_contrasena');
    let campoConfirmacion = document.getElementById('input_confirm_contrasena');

    //  Uso de arreglos y objetos
    let arregloErrores = [];
    let objetoUsuario = {
        nombre: campoNombre.value,
        rut: campoRut.value,
        email: campoEmail.value
    };

    // 1. Validar Nombre 
    if (campoNombre.value == '') {
        campoNombre.classList.add('inputInvalido');
        document.getElementById('error_nombre').style.display = 'block';
        arregloErrores.push('Falta el nombre');
    } else {
        campoNombre.classList.remove('inputInvalido');
        document.getElementById('error_nombre').style.display = 'none';
    }

    // 2. Validar RUT 
    if (campoRut.value == '') {
        campoRut.classList.add('inputInvalido');
        document.getElementById('error_rut').style.display = 'block';
        arregloErrores.push('Falta el RUT');
    } else {
        let rutCorrecto = calcularRut(campoRut.value);
        if (rutCorrecto == false) {
            campoRut.classList.add('inputInvalido');
            document.getElementById('error_rut').style.display = 'block';
            arregloErrores.push('RUT es inválido');
        } else {
            campoRut.classList.remove('inputInvalido');
            document.getElementById('error_rut').style.display = 'none';
        }
    }

    // 3. Validar Email 
    if (campoEmail.value == '') {
        campoEmail.classList.add('inputInvalido');
        document.getElementById('error_email').style.display = 'block';
        arregloErrores.push('Falta el Email');
    } else {
        if (campoEmail.value.includes('@') == false || campoEmail.value.includes('.') == false) {
            campoEmail.classList.add('inputInvalido');
            document.getElementById('error_email').style.display = 'block';
            arregloErrores.push('Email mal formado');
        } else {
            campoEmail.classList.remove('inputInvalido');
            document.getElementById('error_email').style.display = 'none';
        }
    }

    // 4. Validar CV 
    if (campoCv.value != '') {
        let archivo = campoCv.value;
        if (archivo.endsWith('.pdf') == false && archivo.endsWith('.docx') == false) {
            campoCv.classList.add('inputInvalido');
            document.getElementById('error_cv').style.display = 'block';
            arregloErrores.push('Archivo de CV inválido');
        } else {
            campoCv.classList.remove('inputInvalido');
            document.getElementById('error_cv').style.display = 'none';
        }
    } else {
        campoCv.classList.remove('inputInvalido');
        document.getElementById('error_cv').style.display = 'none';
    }

    // 5. Validar Fecha Nacimiento
    if (campoFechaNac.value != '') {
        let fechaCorrecta = revisarFormatoFecha(campoFechaNac.value);
        if (fechaCorrecta == false) {
            campoFechaNac.classList.add('inputInvalido');
            document.getElementById('error_fecha').style.display = 'block';
            arregloErrores.push('Formato de fecha inválido');
        } else {
            campoFechaNac.classList.remove('inputInvalido');
            document.getElementById('error_fecha').style.display = 'none';
        }
    } else {
        campoFechaNac.classList.remove('inputInvalido');
        document.getElementById('error_fecha').style.display = 'none';
    }

    // 6. Validar Contraseña
    if (campoContrasena.value == '') {
        campoContrasena.classList.add('inputInvalido');
        document.getElementById('error_contrasena').style.display = 'block';
        arregloErrores.push('Falta contraseña');
    } else {
        let contrasenaSegura = revisarReglasContrasena(campoContrasena.value);
        if (contrasenaSegura == false) {
            campoContrasena.classList.add('inputInvalido');
            document.getElementById('error_contrasena').style.display = 'block';
            arregloErrores.push('Contraseña débil');
        } else {
            campoContrasena.classList.remove('inputInvalido');
            document.getElementById('error_contrasena').style.display = 'none';
        }
    }

    // 7. Validar Repetir Contraseña 
    if (campoConfirmacion.value == '' || campoConfirmacion.value != campoContrasena.value) {
        campoConfirmacion.classList.add('inputInvalido');
        document.getElementById('error_confirmacion').style.display = 'block';
        arregloErrores.push('Las contraseñas no coinciden');
    } else {
        campoConfirmacion.classList.remove('inputInvalido');
        document.getElementById('error_confirmacion').style.display = 'none';
    }

    // Evaluar estado final
    if (arregloErrores.length == 0) {
        alert('Validación completada. Enviando datos del usuario: ' + objetoUsuario.nombre);
    } else {
        console.log('Se encontraron los siguientes errores:');
        console.log(arregloErrores);
    }
}

function cancelarFormulario() {
    // Restablecer valores
    document.getElementById('input_nombre').value = '';
    document.getElementById('input_rut').value = '';
    document.getElementById('input_email').value = '';
    document.getElementById('input_cv').value = '';
    document.getElementById('inputFechaNac').value = '';
    document.getElementById('input_contrasena').value = '';
    document.getElementById('input_confirm_contrasena').value = '';

    // Restablecer estilos visuales
    let inputs = document.getElementsByClassName('form-control');
    for (let i = 0; i < inputs.length; i++) {
        inputs[i].classList.remove('inputInvalido');
    }

    let mensajes = document.getElementsByClassName('mensajeError');
    for (let j = 0; j < mensajes.length; j++) {
        mensajes[j].style.display = 'none';
    }
}

// Funciones de apoyo algorítmico requeridas por el criterio

function revisarFormatoFecha(texto) {
    if (texto.length != 10) {
        return false;
    }
    if (texto.charAt(2) != '/' || texto.charAt(5) != '/') {
        return false;
    }
    return true;
}

function revisarReglasContrasena(pass) {
    if (pass.length < 8 || pass.length > 12) {
        return false;
    }

    let tieneMayuscula = false;
    let tieneMinuscula = false;
    let tieneNumero = false;
    let tieneEspecial = false;

    let mayusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let minusculas = "abcdefghijklmnopqrstuvwxyz";
    let numeros = "0123456789";
    let especiales = "!@#$%^&*()_+-=[]{}|;':,.<>/?";

    for (let i = 0; i < pass.length; i++) {
        let letra = pass.charAt(i);
        if (mayusculas.includes(letra)) { tieneMayuscula = true; }
        if (minusculas.includes(letra)) { tieneMinuscula = true; }
        if (numeros.includes(letra)) { tieneNumero = true; }
        if (especiales.includes(letra)) { tieneEspecial = true; }
    }

    if (tieneMayuscula == true && tieneMinuscula == true && tieneNumero == true && tieneEspecial == true) {
        return true;
    } else {
        return false;
    }
}

function calcularRut(rutCompleto) {
    if (rutCompleto.includes('-') == false) {
        return false;
    }

    let partes = rutCompleto.split('-');
    let numeroRut = partes[0];
    let digitoIngresado = partes[1].toLowerCase();

    let suma = 0;
    let multiplicador = 2;

    for (let i = numeroRut.length - 1; i >= 0; i--) {
        let digito = parseInt(numeroRut.charAt(i));
        suma = suma + (digito * multiplicador);
        multiplicador = multiplicador + 1;
        if (multiplicador > 7) {
            multiplicador = 2;
        }
    }

    let resto = suma % 11;
    let resultado = 11 - resto;
    let digitoCalculado = resultado.toString();

    if (resultado == 11) {
        digitoCalculado = "0";
    } else if (resultado == 10) {
        digitoCalculado = "k";
    }

    if (digitoCalculado == digitoIngresado) {
        return true;
    } else {
        return false;
    }
}