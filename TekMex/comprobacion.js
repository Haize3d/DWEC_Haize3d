function verificarNombre()
{
    const valor = document.getElementById("nombre").value;

    if(valor == "")
    {
        return false;
    }else
    {
        return true;
    }
}

function verificarApellido()
{
    const valor = document.getElementById("apellido1").value;

    if(valor == "")
    {
        return false;
    }else
    {
        return true;
    }
}

function verificarPasahitzaUno()
{
    const valor = document.getElementById("pasahitza").value;

    if(valor == "")
    {
        return false;
    }else
    {
        return true;
    }
}

function verificarPasahitzaDos()
{
    const valor = document.getElementById("re_pasahitza").value;

    if(valor == "")
    {
        return false;
    }else
    {
        return true;
    }
}

function verificarPasahitzaTres()
{
    const valor1 = document.getElementById("pasahitza").value;
    const valor2 = document.getElementById("re_pasahitza").value;

    if(valor1 === valor2)
    {
        return true;
    }else
    {
        return false;
    }
}

function verificarPasahitzaCuatro()
{
    const valor = document.getElementById("pasahitza").value;

    if((/^(?=.*[0-9])(?=.*[!@#%^&*]).{12,}$/).test(valor))
    {
        return true;
    }else
    {
        return false;
    }
}

function verificarFechaNacimientoUno()
{
    const valor = document.getElementById("fe_nac").value;

    if(valor == "")
    {
        return false;
    }else
    {
        return true;
    }
}

/*
https://www.geeksforgeeks.org/javascript/age-calculator-design-using-html-css-and-javascript/
https://www.w3schools.com/howto/howto_js_get_date.asp
*/
function getDOB()
{
    // Get the values from the input fields
    const dobInput = document.getElementById('fe_nac').value;
    const currentDate = new Date();
    // Convert input values to Date objects
    const dob = new Date(dobInput);
    // Calculate age
    let age = currentDate.getFullYear() - dob.getFullYear();
    const monthDifference = currentDate.getMonth() - dob.getMonth();
    // Adjust age if the birthday hasn't occurred yet this year
    if (monthDifference < 0 || (monthDifference === 0 && currentDate.getDate() < dob.getDate())) {
        age--;
    }
    return age;
}

function verificarFechaNacimientoDos()
{
    const valor = document.getElementById("fe_nac").value;

    if(getDOB() < 18)
    {
        return false;
    }else
    {
        return true;
    }
}

function verificarDni()
{
    const valor = document.getElementById("n_documento").value;

    if(valor == "")
    {
        return false;
    }else
    {
        if((/^[0-9]{8}[A-Za-z]$/).test(valor))
        {
            return true;
        }else
        {
            return false;
        }
    }
}

function verificarEmailUno()
{
    const valor = document.getElementById("email").value;

    if(valor == "")
    {
        return false;
    }else
    {
        return true;
    }
}

function verificarEmailDos()
{
    const valor = document.getElementById("re_email").value;

    if(valor == "")
    {
        return false;
    }else
    {
        return true;
    }
}

function verificarEmailTres()
{
    const valor = document.getElementById("email").value;

    if((/^[\w\-\.]+@([\w-]+\.)+[\w-]{2,}$/).test(valor))
    {
        return true;
    }else
    {
        return false;
    }
}

function verificarEmailCuatro()
{
    const valor1 = document.getElementById("email").value;
    const valor2 = document.getElementById("re_email").value;

    if(valor1 === valor2)
    {
        return true;
    }else
    {
        return false;
    }
}

function verificarTelefonoUno()
{
    const valor = document.getElementById("num_tel").value;

    if(valor == "")
    {
        return false;
    }else
    {
        return true;
    }
}
function verificarTelefonoDos()
{
    const valor = document.getElementById("num_tel").value;
    const num1 = valor.slice(0, 1);
    const num2 = valor.slice(1);

    if((/^[6789+]$/).test(num1))
    {
        if((/^\d{8,}$/).test(num2))
        {
            return true;
        }else
        {
            return false;
        }
    }else
    {
        return false;
    }
}

function verificarNumsoporte()
{
    const valor = document.getElementById("num_soporte").value;

    if(valor == "")
    {
        return false;
    }else
    {
        return true;
    }
}

function verificarConsentimiento()
{
    const valor = document.getElementById("declaracion_consentimieno").checked;

    if(valor)
    {
        return true;
    }else
    {
        return false;
    }
}

const listaErrores = document.getElementById("lista-errores");

function validacionesFormulario()
{
    listaErrores.innerHTML = "";

    if(!verificarNombre())
    {
        const li = document.createElement("li");
        li.textContent = 'Debe rellenar el campo "Nombre".';
        listaErrores.appendChild(li);
    }

    if(!verificarApellido())
    {
        const li = document.createElement("li");
        li.textContent = 'Debe rellenar el campo "Primer apellido".';
        listaErrores.appendChild(li);
    }

    if(!verificarPasahitzaUno())
    {
        const li = document.createElement("li");
        li.textContent = 'Debe rellenar el campo "Contraseña".';
        listaErrores.appendChild(li);
    }
    if(!verificarPasahitzaDos())
    {
        const li = document.createElement("li");
        li.textContent = 'Debe rellenar el campo "Repetir contraseña".';
        listaErrores.appendChild(li);
    }
    if(!verificarPasahitzaTres())
    {
        const li = document.createElement("li");
        li.textContent = 'Los campos "Contraseña" y "Repetir contraseña" deben coincidir.';
        listaErrores.appendChild(li);
    }
    if(!verificarPasahitzaCuatro())
    {
        const li = document.createElement("li");
        li.textContent = 'Los campos "Contraseña" y "Repetir contraseña" deben tener más de 12 caracteres y contener al menos un número y un símbolo de los siguientes: !@#%^&*.';
        listaErrores.appendChild(li);
    }

    if(!verificarFechaNacimientoUno())
    {
        const li = document.createElement("li");
        li.textContent = 'El formato del campo "fecha de nacimiento" no es correcto, el formato es dd/mm/aaaa.';
        listaErrores.appendChild(li);
    }
    if(!verificarFechaNacimientoDos())
    {
        const li = document.createElement("li");
        li.textContent = 'La “Fecha de nacimiento” tiene que ser de una persona que sea mayor de edad.';
        listaErrores.appendChild(li);
    }

    if(!verificarDni())
    {
        const li = document.createElement("li");
        li.textContent = 'El Tipo de documento seleccionado en el registro es DNI. Revise los campos TIPO de documento y Documento.';
        listaErrores.appendChild(li);
        const lii = document.createElement("li");
        lii.textContent = 'Si es un DNI, consta de 9 caracteres, 8 numéricos y una letra al final. Si su DNI tiene menos de 9 caracteres, complete con 0 a la izquierda hasta completar el número de caracteres necesarios.';
        listaErrores.appendChild(lii);
    }
    
    if(!verificarEmailUno())
    {
        const li = document.createElement("li");
        li.textContent = 'Debe rellenar el campo "Correo electrónico".';
        listaErrores.appendChild(li);
    }
    if(!verificarEmailDos())
    {
        const li = document.createElement("li");
        li.textContent = 'Debe rellenar el campo "Repetir correo electrónico".';
        listaErrores.appendChild(li);
    }
    if(!verificarEmailTres())
    {
        const li = document.createElement("li");
        li.textContent = 'La dirección de correo electrónico no tiene un formato correcto.';
        listaErrores.appendChild(li);
    }
    if(!verificarEmailCuatro())
    {
        const li = document.createElement("li");
        li.textContent = 'Los campos "Correo electrónico" y "Repetir correo electrónico" deben coincidr.';
        listaErrores.appendChild(li);
    }

    if(!verificarTelefonoUno())
    {
        const li = document.createElement("li");
        li.textContent = 'Debe rellenar el campo "Teléfono móvil".';
        listaErrores.appendChild(li);
    }
    if(!verificarTelefonoDos())
    {
        const li = document.createElement("li");
        li.textContent = 'El campo “Teléfono móvil” tiene que tener al menos 9 dígitos. El primer número debe ser un 6, un 7, un 8, un 9 o un +.';
        listaErrores.appendChild(li);
    }

    if(!verificarNumsoporte())
    {
        const li = document.createElement("li");
        li.textContent = 'El campo "Número de soporte/IDESP/IXESP" es obligatorio.';
        listaErrores.appendChild(li);
    }

    if(!verificarConsentimiento())
    {
        const li = document.createElement("li");
        li.textContent = 'Debe dar su consentimiento, en el apartado "DECLARACIONES", al tratamiento de sus datos de carácter personal.';
        listaErrores.appendChild(li);
    }
}

const btnAceptar = document.getElementById("btn_aceptar");
btnAceptar.addEventListener("click",  function(event)
{
    event.preventDefault();
    if(confirm("¿Quiere enviar el formulario?"))
    {
        validacionesFormulario();
    }
})